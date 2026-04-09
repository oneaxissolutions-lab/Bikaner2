import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

// 🔥 LIVE API
const API = "https://bikaner2.onrender.com";

const Dashboard = ({ system = "all" }) => {
  const [salesData, setSalesData] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchData();
  }, [system]);

  const fetchData = async () => {
    try {
      const [orderRes, prodRes] = await Promise.all([
        fetch(`${API}/orders`),
        fetch(`${API}/api/products`) // ✅ FIXED
      ]);

      const ordersData = await orderRes.json();
      const prods = await prodRes.json();

      // ✅ SYSTEM FILTER
      const filtered =
        system === "all"
          ? ordersData
          : ordersData.filter((o) => o.system === system);

      setOrders(filtered);
      setProducts(prods);

      // ✅ MONTHLY DATA
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

      const monthly = months.map((m, index) => {
        const total = filtered
          .filter((o) => new Date(o.date).getMonth() === index)
          .reduce((s, o) => s + o.total, 0);

        return { name: m, value: total };
      });

      setSalesData(monthly);

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ CALCULATIONS
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;

  const totalItems = orders.reduce(
    (sum, o) =>
      sum + o.items.reduce((s, i) => s + i.qty, 0),
    0
  );

  return (
    <div className="bg-[#f5f7fb] min-h-screen p-4 md:p-6">

      <h1 className="text-xl font-bold mb-6">Dashboard</h1>

      {/* CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">

        <div className="bg-blue-500 text-white p-4 rounded-xl">
          <p>Total Orders</p>
          <h2 className="text-xl font-bold">{totalOrders}</h2>
        </div>

        <div className="bg-green-500 text-white p-4 rounded-xl">
          <p>Total Billing</p>
          <h2 className="text-xl font-bold">₹{totalRevenue}</h2>
        </div>

        <div className="bg-orange-500 text-white p-4 rounded-xl">
          <p>Avg Order</p>
          <h2 className="text-xl font-bold">
            ₹{totalOrders ? Math.round(totalRevenue / totalOrders) : 0}
          </h2>
        </div>

        <div className="bg-purple-500 text-white p-4 rounded-xl">
          <p>Revenue</p>
          <h2 className="text-xl font-bold">₹{totalRevenue}</h2>
        </div>

        <div className="bg-indigo-500 text-white p-4 rounded-xl">
          <p>Total Items</p>
          <h2 className="text-xl font-bold">{totalItems}</h2>
        </div>

      </div>

      {/* GRAPH */}
      <div className="bg-white p-5 rounded-xl shadow-md h-72 mb-6">
        <h2 className="font-semibold mb-3">Sales by Month</h2>

        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="name" />
            <Tooltip />

            <Bar dataKey="value" radius={[10, 10, 0, 0]}>
              {salesData.map((_, index) => (
                <Cell
                  key={index}
                  fill={index % 2 === 0 ? "#4f46e5" : "#3b82f6"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* RECENT ORDERS */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Recent Orders</h2>

        {orders.slice(-5).map((o) => (
          <div key={o._id} className="flex justify-between border-b py-2 text-sm">
            <span>{o.system}</span>
            <span>₹{o.total}</span>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-gray-400">No Orders Found</p>
        )}
      </div>

    </div>
  );
};

export default Dashboard;