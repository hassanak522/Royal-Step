import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderNumber, phone, currentSize, requestedSize, notes } = body;

    if (!orderNumber || !requestedSize) {
      return NextResponse.json(
        { error: 'Order number and requested size are required.' },
        { status: 400 }
      );
    }

    const order = await prisma.onlineOrder.findUnique({
      where: { orderNumber: orderNumber.trim() },
      include: {
        OnlineOrderLine: {
          include: {
            ProductVariant: {
              include: { product: true },
            },
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    if (phone) {
      const normalizedStored = order.phone.replace(/\D/g, '');
      const normalizedInput = String(phone).replace(/\D/g, '');
      if (
        normalizedInput.length < 7 ||
        !normalizedStored.endsWith(normalizedInput.slice(-7))
      ) {
        return NextResponse.json(
          { error: 'Phone number does not match order.' },
          { status: 403 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `Size exchange request (EU ${requestedSize}) submitted for order ${order.orderNumber}.`,
        orderNumber: order.orderNumber,
        currentSize: currentSize || null,
        requestedSize,
        notes: notes || null,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Exchange POST error:', error);
    return NextResponse.json(
      { error: error.message || 'Exchange request failed' },
      { status: 400 }
    );
  }
}