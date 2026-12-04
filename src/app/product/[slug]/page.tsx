import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ProductClientView from './ProductClientView';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      Category: true,
      Brand: true,
      variants: {
        where: { active: true },
        include: {
          stockBalances: true,
        },
        orderBy: { size: 'asc' },
      },
    },
  });

  if (!product) {
    notFound();
  }

  // Convert Prisma Decimal fields to plain numbers for Client Component serialization
  const serializedProduct = {
    ...product,
    variants: product.variants.map((v) => ({
      ...v,
      price: Number(v.price),
      cost: v.cost ? Number(v.cost) : null,
    })),
  };

  return <ProductClientView product={serializedProduct} />;
}