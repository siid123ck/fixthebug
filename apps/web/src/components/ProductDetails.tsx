import type { Product } from "../api/client";

export function ProductDetails({ product }: { product: Product }) {
  return (
    <section className="details">
      <h2>{product.name}</h2>
      <p>${(product.priceCents / 100).toFixed(2)}</p>
      {/* Seeded security issue: product description is rendered as trusted HTML from API. */}
      <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
    </section>
  );
}
