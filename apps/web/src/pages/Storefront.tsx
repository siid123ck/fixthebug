import { useEffect, useState } from "react";
import { apiGet, type Product } from "../api/client";
import { ProductCard } from "../components/ProductCard";
import { ProductDetails } from "../components/ProductDetails";

export function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    apiGet<{ products: Product[] }>(`/products?q=${encodeURIComponent(query)}`).then((data) => {
      setProducts(data.products);
    });
    // Seeded performance/reliability issue: no cancellation/debounce. Every keypress fires a request.
  }, [query]);

  return (
    <main>
      <h1>Fitxaa</h1>
      <p>Performance gym wear built for everyday athletes.</p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products"
        aria-label="Search products"
      />
      <section className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
        ))}
      </section>
      {selectedProduct && <ProductDetails product={selectedProduct} />}
    </main>
  );
}
