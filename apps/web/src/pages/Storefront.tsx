import { useEffect, useState } from "react";
import { apiGet, type Product } from "../api/client";
import { ProductCard } from "../components/ProductCard";
import { ProductDetails } from "../components/ProductDetails";

export function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    const timeoutId = setTimeout(() => {
      apiGet<{ products: Product[] }>(`/products?q=${encodeURIComponent(query)}`)
        .then((data) => {
          if(!isCurrent) return;
            setProducts(data.products);
            setError(null);
          
        })
        .catch((err) => {
          if (!isCurrent) {
            return;
          }
          setError("Failed to fetch products");
        });
    }, 300);

    return () => {
      isCurrent = false;
      window.clearTimeout(timeoutId);
    };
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

      {error && <p className="error">{error}</p>}
      <section className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onView={setSelectedProduct} />
        ))}
      </section>
      {selectedProduct && <ProductDetails product={selectedProduct} />}
    </main>
  );
}
