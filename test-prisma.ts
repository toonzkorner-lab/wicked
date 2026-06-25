import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log("Checking if coupon exists on Prisma client:", 'coupon' in prisma);
}

main().catch(console.error);
