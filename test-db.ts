import { prisma } from './src/lib/db';

async function test() {
  const orders = await prisma.order.findMany();
  console.log("Orders count:", orders.length);
  if (orders.length > 0) {
    console.log("First order ID:", orders[0].id);
  }
}

test();
