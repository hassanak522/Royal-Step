import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.trim() || '';

    if (!q) {
      return NextResponse.json([]);
    }

    const products = await prisma.product.findMany({
      where: {
        active: true,
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { Category: { name: { contains: q, mode: 'insensitive' } } },
          {
            variants: {
              some: {
                active: true,
                OR: [
                  { sku: { contains: q, mode: 'insensitive' } },
                  { color: { contains: q, mode: 'insensitive' } },
                ],
              },
            },
          },
        ],
      },
      include: {
        Category: true,
        Brand: true,
        variants: {
          where: { active: true },
          orderBy: { price: 'asc' },
          take: 1,
        },
      },
      take: 20,
    });

    const formatted = products.map((product) => ({
      ...product,
      variants: product.variants.map((v) => ({
        ...v,
        price: Number(v.price),
        cost: v.cost ? Number(v.cost) : null,
      })),
    }));

    return NextResponse.json(formatted);
  } catch (error: any) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: error.message || 'Search failed' },
      { status: 500 }
    );
  }
}