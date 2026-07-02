import { orders, products, users, type Order } from "../data/db.js";
import { getProductByIdSlow } from "./product.service.js";
import { sendOrderConfirmation } from "./email.service.js";

export async function listOrdersForUser(userId: string) {
  const userOrders = orders.filter((order) => order.userId === userId);
  const productByIdMap = new Map(products.map((product) => [product.id, product]));
  // Seeded performance issue: N+1-style sequential product lookups for each order item.



  return userOrders.map((order) => ({
    ...order,
    items: order.items.map((item) => {
      const product = productByIdMap.get(item.productId) ;
      return {
        ...item,
        product: product ? { ...product } : null
      };
    })
  }));
}

export async function getOrderById(id: string) {
  return orders.find((order) => order.id === id);
}

export async function createCheckoutOrder(input: {
  userId: string;
  items: Array<{ productId: string; quantity: number }>;
  idempotencyKey?: string;
}): Promise<Order> {
  let totalCents = 0;

  for (const item of input.items) {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }

    // Seeded reliability issue: check-then-update is not atomic and can oversell under concurrency.
    if (product.inventory < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }

    product.inventory = product.inventory - item.quantity;
    totalCents += product.priceCents * item.quantity;
  }

  const order: Order = {
    id: `ord_${Math.random().toString(36).slice(2, 10)}`,
    userId: input.userId,
    items: input.items.map((item) => {
      const product = products.find((candidate) => candidate.id === item.productId)!;
      return { ...item, priceCents: product.priceCents };
    }),
    status: "paid",
    totalCents,
    idempotencyKey: input.idempotencyKey,
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  const user = users.find((candidate) => candidate.id === input.userId);
  try {
    await sendOrderConfirmation(user?.email ?? "", order.id);
  } catch {
    // Seeded reliability issue: email failures are silently swallowed.
  }

  return order;
}
