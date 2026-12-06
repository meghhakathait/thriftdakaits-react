import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { showToast } from "../../buyer/helper/toast-utility";
import api from "../../api/config";

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({});
  const dashboardStats = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setStats(res.data.stats);
    } catch (error) {
      showToast("error", "Failed to get data");
    }
  };
  useEffect(() => {
    dashboardStats();
  }, []);
  return (
    <div>
      <h1>Welcome back, {user?.name || "Admin"}!</h1>

      <div className="grid grid-cols-2 gap-5 p-5">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Total Products</h3>
          <h1 className="text-3xl font-bold">{stats.totalProducts}</h1>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Total Customers</h3>
          <h1 className="text-3xl font-bold">{stats.totalUsers}</h1>
        </div>
        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Total Orders</h3>
          <h1 className="text-3xl font-bold">{stats.totalOrders}</h1>
        </div>
        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Pending Orders</h3>
          <h1 className="text-3xl font-bold">{stats.pendingOrders}</h1>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Total Revenue</h3>
          <h1 className="text-3xl font-bold">₹{stats.totalRevenue}</h1>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3>Low Stock Products</h3>
          <h1 className="text-3xl font-bold">
            {stats.lowStockProducts?.length > 0 ? (
              stats.lowStockProducts.map((lowStockProduct) => (
                <div
                  key={lowStockProduct.id}
                  className="flex justify-between border-b py-3"
                >
                  <p>{lowStockProduct.name}</p>
                  <p className="font-semibold text-red-500">
                    {lowStockProduct.totalStock} left
                  </p>
                </div>
              ))
            ) : (
              <p>No low stock products.</p>
            )}
          </h1>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
