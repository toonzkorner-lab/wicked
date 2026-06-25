import { prisma } from './src/lib/db';
import { updateOrderStatus } from './src/actions/admin';
import { deleteOrder } from './src/actions/orders';

async function test() {
  const order = await prisma.order.findFirst();
  if (!order) {
    console.log("No orders found");
    return;
  }
  console.log("Found order:", order.id);

  try {
    const res = await updateOrderStatus(order.id, 'shipped');
    console.log("Update result:", res);
  } catch (e: any) {
    console.error('Update Error:', e.message);
  }

  try {
    const res2 = await deleteOrder(order.id);
    console.log("Delete result:", res2);
  } catch (e: any) {
    console.error('Delete Error:', e.message);
  }
}

test();
