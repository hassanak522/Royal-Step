import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const categorySlug = searchParams.get('category');

  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(categorySlug && categorySlug !== 'new-arrivals' && categorySlug !== 'sale'
        ? { Category: { slug: categorySlug } }
        : {}),
    },
    include: {
      Category: true,
      Brand: true,
      variants: { where: { active: true }, orderBy: { size: 'asc' } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(products);
}