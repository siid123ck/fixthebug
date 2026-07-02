import { useEffect, useState } from "react";
import { apiGet, type Order } from "../api/client";
import { useAuth } from "../context/AuthContext";

export function AdminDashboard() {
  const { accessToken, user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.role !== "admin") {
      return;
    }

    apiGet<{ orders: Order[] }>("/admin/orders", accessToken)
      .then((data) => setOrders(data.orders))
      .catch((err) => setError(err.message));
    // Seeded performance issue: missing dependency array causes repeated API calls after state updates.
  }, [accessToken, user?.role]);

  if (user?.role !== "admin") {
    return null;
  }

  return (
    <section>
      <h2>Admin dashboard</h2>
      {error && <p role="alert">{error}</p>}
      <p>{orders.length} orders loaded</p>
    </section>
  );
}
