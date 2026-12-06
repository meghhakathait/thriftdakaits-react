import { Outlet } from "react-router";
import Sidebar from "../admin/components/layout/Sidebar";
import Navbar from "../admin/components/layout/Navbar";

function AdminLayout() {
  const adminRoutes = [
    { url: "/admin", icon: "layout-dashboard", text: "Dashboard" },
    { url: "/admin/products", icon: "package", text: "Products" },
    { url: "/admin/add-product", icon: "package-plus", text: "Add Product" },
    { url: "/admin/orders", icon: "receipt-text", text: "Orders" },
    { url: "/admin/customers", icon: "users", text: "Customers" },
    { url: "/admin/categories", icon: "list", text: "Categories" },
    { url: "/admin/reviews", icon: "square-pen", text: "Reviews" },
    { url: "/admin/settings", icon: "settings", text: "Settings" },
    { url: "/login", text: "Login" },
  ];
  const navRoutes = [
    { url: "/notifications", icon: "bell" },
    { url: "/admin/account", icon: "user" },
  ];

  return (
    <>
      <div className="flex min-h-screen bg-gray-100">
        {/* Left Sidebar */}
        <Sidebar routes={adminRoutes} />

        {/* Right Content */}
        <div className="flex-1 min-w-0">
          <Navbar navRoutes={navRoutes} />

          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}

export default AdminLayout;
