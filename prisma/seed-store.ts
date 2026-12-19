import { PrismaClient, LocationType } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  // 1. Create active Warehouse location (required by /api/checkout)
  const warehouse = await prisma.location.upsert({
    where: { code: 'CW-KHI-01' },
    update: { active: true },
    create: {
      id: crypto.randomUUID(),
      code: 'CW-KHI-01',
      name: 'Korangi Central Warehouse',
      type: LocationType.WAREHOUSE,
      active: true,
    },
  });

  // 2. Create Categories
  const menCat = await prisma.category.upsert({
    where: { slug: 'men' },
    update: {},
    create: { id: crypto.randomUUID(), name: 'Men', slug: 'men' },
  });

  const traditionalCat = await prisma.category.upsert({
    where: { slug: 'traditional' },
    update: {},
    create: { id: crypto.randomUUID(), name: 'Traditional', slug: 'traditional' },
  });

  // 3. Create Sample Products & Variants
  const oxford = await prisma.product.upsert({
    where: { slug: 'oxford-formal-leather' },
    update: { active: true },
    create: {
      id: crypto.randomUUID(),
      title: 'Executive Oxford Leather',
      slug: 'oxford-formal-leather',
      description: 'Hand-burnished full-grain cowhide Oxford built for formal occasions.',
      active: true,
      categoryId: menCat.id,
    },
  });

  const peshawari = await prisma.product.upsert({
    where: { slug: 'peshawari-double-sole' },
    update: { active: true },
    create: {
      id: crypto.randomUUID(),
      title: 'Double-Sole Kaptaan Chappal',
      slug: 'peshawari-double-sole',
      description: 'Hand-stitched heritage Peshawari chappal with durable double sole.',
      active: true,
      categoryId: traditionalCat.id,
    },
  });

  // 4. Add EU Sizes (Variants) + Initial Warehouse Stock
  const sizes = ['40', '41', '42', '43', '44'];

  for (const size of sizes) {
    const oxVariant = await prisma.productVariant.upsert({
      where: { sku: `RS-OX-BLK-${size}` },
      update: {},
      create: {
        id: crypto.randomUUID(),
        productId: oxford.id,
        sku: `RS-OX-BLK-${size}`,
        barcode: `8960000100${size}`,
        size,
        color: 'Black',
        price: 7500,
        active: true,
      },
    });

    await prisma.stockBalance.upsert({
      where: {
        locationId_variantId: { locationId: warehouse.id, variantId: oxVariant.id },
      },
      update: {},
      create: {
        id: crypto.randomUUID(),
        locationId: warehouse.id,
        variantId: oxVariant.id,
        onHand: 15,
      },
    });

    const peshVariant = await prisma.productVariant.upsert({
      where: { sku: `RS-PK-BRN-${size}` },
      update: {},
      create: {
        id: crypto.randomUUID(),
        productId: peshawari.id,
        sku: `RS-PK-BRN-${size}`,
        barcode: `8960000200${size}`,
        size,
        color: 'Brown',
        price: 5200,
        active: true,
      },
    });

    await prisma.stockBalance.upsert({
      where: {
        locationId_variantId: { locationId: warehouse.id, variantId: peshVariant.id },
      },
      update: {},
      create: {
        id: crypto.randomUUID(),
        locationId: warehouse.id,
        variantId: peshVariant.id,
        onHand: 20,
      },
    });
  }

  console.log('✅ Seeded warehouse, categories, 2 products, and EU 40–44 stock balances.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
