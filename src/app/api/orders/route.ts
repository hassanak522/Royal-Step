import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get('orderNumber')?.trim();
    const phone = searchParams.get('phone')?.trim();

    if (!orderNumber) {
      return NextResponse.json(
        { error: 'Order number is required.' },
        { status: 400 }
      );
    }

    const order = await prisma.onlineOrder.findUnique({
      where: { orderNumber },
      include: {
        OnlineOrderLine: {
          include: {
            ProductVariant: {
              include: {
                product: true,
              },
            },
          },
        },
        OnlineReturn: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    if (phone) {
      const normalizedStored = order.phone.replace(/\D/g, '');
      const normalizedInput = phone.replace(/\D/g, '');
      if (
        normalizedInput.length < 7 ||
        !normalizedStored.endsWith(normalizedInput.slice(-7))
      ) {
        return NextResponse.json(
          { error: 'Phone number does not match this order.' },
          { status: 403 }
        );
      }
    }

    return NextResponse.json({
      order: {
        ...order,
        subtotal: Number(order.subtotal),
        shippingFee: Number(order.shippingFee),
        total: Number(order.total),
        OnlineOrderLine: order.OnlineOrderLine.map((line) => ({
          ...line,
          unitPrice: Number(line.unitPrice),
          lineTotal: Number(line.unitPrice) * line.quantity,
          ProductVariant: {
            ...line.ProductVariant,
            price: Number(line.ProductVariant.price),
            cost: line.ProductVariant.cost
              ? Number(line.ProductVariant.cost)
              : null,
          },
        })),
      },
    });
  } catch (error: any) {
    console.error('Order lookup error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch order' },
      { status: 500 }
    );
  }
}