import { Account } from "./pages/Account";
import { AdminDashboard } from "./pages/AdminDashboard";
import { Storefront } from "./pages/Storefront";

export function App() {
  return (
    <div>
      <Storefront />
      <Account />
      <AdminDashboard />
    </div>
  );
}
