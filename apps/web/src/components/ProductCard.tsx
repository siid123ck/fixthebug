import type { Product } from "../api/client";
import { useCart } from "../context/CartContext";

export function ProductCard({ product, onView }: { product: Product; onView(product: Product): void }) {
  const { addItem } = useCart();

  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>${(product.priceCents / 100).toFixed(2)}</p>
      <p>{product.inventory} in stock</p>
      <button onClick={() => onView(product)}>View details</button>
      <button onClick={() => addItem(product)}>Add to cart</button>
    </article>
  );
}
