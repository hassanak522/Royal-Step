import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get('orderNumber')?.trim();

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
              include: { product: true },
            },
          },
        },
        OnlineReturn: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    return NextResponse.json({
      orderNumber: order.orderNumber,
      status: order.status,
      returns: order.OnlineReturn,
    });
  } catch (error: any) {
    console.error('Returns GET error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch return status' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderNumber, phone, reason, notes } = body;

    if (!orderNumber) {
      return NextResponse.json(
        { error: 'Order number is required.' },
        { status: 400 }
      );
    }

    const order = await prisma.onlineOrder.findUnique({
      where: { orderNumber: orderNumber.trim() },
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
        message: 'Return request registered for customer support review.',
        orderNumber: order.orderNumber,
        reason: reason || 'CUSTOMER_RETURN',
        notes: notes || null,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Returns POST error:', error);
    return NextResponse.json(
      { error: error.message || 'Return request failed' },
      { status: 400 }
    );
  }
}