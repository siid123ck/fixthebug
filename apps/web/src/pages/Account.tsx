import { FormEvent, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export function Account() {
  const { user, login, logout } = useAuth();
  const { items, checkout, subtotalCents } = useCart();
  const [email, setEmail] = useState("maya@example.com");
  const [password, setPassword] = useState("Password123!");
  const [message, setMessage] = useState("");

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    await login(email, password);
  }

  async function handleCheckout() {
    const orderId = await checkout();
    setMessage(`Order created: ${orderId}`);
  }

  if (!user) {
    return (
      <form onSubmit={handleLogin}>
        <h2>Login</h2>
        <input value={email} onChange={(event) => setEmail(event.target.value)} />
        <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" />
        <button>Login</button>
      </form>
    );
  }

  return (
    <section>
      <h2>Account</h2>
      <p>Signed in as {user.email}</p>
      <button onClick={logout}>Logout</button>
      <h3>Cart</h3>
      <p>{items.length} items</p>
      <p>Total: ${(subtotalCents / 100).toFixed(2)}</p>
      <button disabled={items.length === 0} onClick={handleCheckout}>
        Checkout
      </button>
      {message && <p>{message}</p>}
    </section>
  );
}
