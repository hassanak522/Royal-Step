import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { LocationType, OnlinePaymentMethod } from '@prisma/client';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customer, items, paymentMethod } = body;

    if (!customer?.name || !customer?.phone || !customer?.address) {
      return NextResponse.json(
        { error: 'Customer name, phone, and delivery address are required.' },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 });
    }

    const idempotencyKey =
      req.headers.get('x-idempotency-key') ||
      `WEB-ORD-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    const requestHash = crypto
      .createHash('sha256')
      .update(JSON.stringify(body))
      .digest('hex');

    // Return existing order if idempotency key was already processed
    const existingOrder = await prisma.onlineOrder.findUnique({
      where: { idempotencyKey },
      include: { OnlineOrderLine: true },
    });

    if (existingOrder) {
      return NextResponse.json(
        {
          success: true,
          order: {
            ...existingOrder,
            subtotal: Number(existingOrder.subtotal),
            shippingFee: Number(existingOrder.shippingFee),
            total: Number(existingOrder.total),
            OnlineOrderLine: existingOrder.OnlineOrderLine.map((line) => ({
              ...line,
              unitPrice: Number(line.unitPrice),
              lineTotal: Number(line.unitPrice) * line.quantity,
            })),
          },
        },
        { status: 200 }
      );
    }

    const order = await prisma.$transaction(async (tx) => {
      // 1. Locate active warehouse in Railway ERP
      const warehouse = await tx.location.findFirstOrThrow({
        where: { type: LocationType.WAREHOUSE, active: true },
      });

      let subtotal = 0;
      const lineItemsToCreate: Array<{
        id: string;
        variantId: string;
        quantity: number;
        unitPrice: number;
      }> = [];

      // 2. Validate variants & atomically reserve online stock
      for (const item of items) {
        const quantity = Number(item.quantity) || 1;
        if (quantity <= 0) {
          throw new Error('Invalid item quantity.');
        }

        const variant = await tx.productVariant.findUniqueOrThrow({
          where: { id: item.variantId },
          include: { product: true },
        });

        if (!variant.active || !variant.product.active) {
          throw new Error(`${variant.product.title} is currently unavailable.`);
        }

        const stock = await tx.stockBalance.findUnique({
          where: {
            locationId_variantId: {
              locationId: warehouse.id,
              variantId: variant.id,
            },
          },
        });

        if (stock) {
          const sellable =
            stock.onHand -
            stock.reservedOnline -
            stock.reservedReplenish -
            stock.reservedOffline -
            stock.quarantined -
            stock.safetyBuffer;

          if (sellable < quantity) {
            throw new Error(
              `Insufficient stock for ${variant.product.title} (Size ${variant.size})`
            );
          }

          await tx.stockBalance.update({
            where: { id: stock.id },
            data: { reservedOnline: { increment: quantity } },
          });
        }

        const unitPrice = Number(variant.price);
        subtotal += unitPrice * quantity;

        lineItemsToCreate.push({
          id: crypto.randomUUID(),
          variantId: variant.id,
          quantity,
          unitPrice,
        });
      }

      const shippingFee = subtotal >= 4999 ? 0 : 250;
      const total = subtotal + shippingFee;
      const orderNumber = `RS-ON-${Date.now().toString().slice(-6)}`;

      // 3. Create OnlineOrder & OnlineOrderLine records in Railway ERP
      const createdOrder = await tx.onlineOrder.create({
        data: {
          id: crypto.randomUUID(),
          orderNumber,
          idempotencyKey,
          requestHash,
          warehouseId: warehouse.id,
          customerName: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email?.trim() || null,
          address: customer.address.trim(),
          city: customer.city?.trim() || 'Karachi',
          paymentMethod:
            paymentMethod === 'CARD'
              ? OnlinePaymentMethod.CARD
              : OnlinePaymentMethod.COD,
          subtotal,
          shippingFee,
          total,
          updatedAt: new Date(),
          OnlineOrderLine: {
            create: lineItemsToCreate,
          },
        },
        include: {
          OnlineOrderLine: true,
        },
      });

      return createdOrder;
    });

    return NextResponse.json(
      {
        success: true,
        order: {
          ...order,
          subtotal: Number(order.subtotal),
          shippingFee: Number(order.shippingFee),
          total: Number(order.total),
          OnlineOrderLine: order.OnlineOrderLine.map((line) => ({
            ...line,
            unitPrice: Number(line.unitPrice),
            lineTotal: Number(line.unitPrice) * line.quantity,
          })),
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to place order' },
      { status: 400 }
    );
  }
}