import { createOrder } from './src/actions/orders';
import { prisma } from './src/lib/db';

async function test() {
  try {
    const res = await createOrder(
      [
        {
          product: {
            id: "test-product-123",
            name: "Test",
            price: 30,
            category: "Vapes",
            subcategory: "Disposable",
            image: "",
            description: "Test",
            rating: 5,
            inventory: 10,
            gallery: [],
          },
          quantity: 1
        }
      ],
      0,
      { name: "Store Owner", address: "9511", city: "San Antonio", state: "TX", zip: "78217" },
      undefined,
      undefined,
      0,
      "GIFT-BQ3L8U-8071",
      30
    );
    console.log(res);
  } catch(e) {
    console.error(e);
  }
}

test();
