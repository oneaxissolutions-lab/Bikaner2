import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#0ea5e9"];

const Dashboard = ({ system = "all" }) => {
  const [salesData, setSalesData] = useState([]);
  const [orders, setOrders] = useState([]);
  const [topItems, setTopItems] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [system]);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API}/orders`);
      const data = await res.json();

      const filtered =
        system === "all"
          ? data
          : data.filter((o) => o.system === system);

      setOrders(filtered);

      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

      const monthly = months.map((m, i) => {
        const total = filtered
          .filter((o) => new Date(o.date).getMonth() === i)
          .reduce((s, o) => s + o.total, 0);
        return { name: m, value: total };
      });

      setSalesData(monthly);

      let map = {};
      filtered.forEach((o) => {
        o.items?.forEach((i) => {
          map[i.name] = (map[i.name] || 0) + i.qty;
        });
      });

      const top = Object.keys(map).map((k) => ({
        name: k,
        value: map[k],
      }));

      setTopItems(top.sort((a, b) => b.value - a.value).slice(0, 5));

    } catch (err) {
      console.log(err);
    }
  };

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const totalOrders = orders.length;
  const totalItems = orders.reduce(
    (sum, o) => sum + (o.items?.reduce((s, i) => s + i.qty, 0) || 0),
    0
  );

  return (
    <div className="min-h-screen p-3 md:p-5">

      {/* ✅ heading - mobile pe chhota */}
      <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">📊 Dashboard</h1>

      {/* CARDS - 2 col mobile, 4 col desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">

        <div className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white p-3 md:p-5 rounded-xl shadow">
          <p className="text-xs md:text-sm">Total Orders</p>
          <h2 className="text-xl md:text-2xl font-bold">{totalOrders}</h2>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-3 md:p-5 rounded-xl shadow">
          <p className="text-xs md:text-sm">Total Revenue</p>
          <h2 className="text-xl md:text-2xl font-bold">₹{totalRevenue}</h2>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white p-3 md:p-5 rounded-xl shadow">
          <p className="text-xs md:text-sm">Avg Order</p>
          <h2 className="text-xl md:text-2xl font-bold">
            ₹{totalOrders ? Math.round(totalRevenue / totalOrders) : 0}
          </h2>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 md:p-5 rounded-xl shadow">
          <p className="text-xs md:text-sm">Total Items</p>
          <h2 className="text-xl md:text-2xl font-bold">{totalItems}</h2>
        </div>

      </div>

      {/* CHARTS - 1 col mobile, 2 col desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">

        {/* BAR CHART */}
        <div className="bg-white p-3 md:p-5 rounded-xl shadow h-60 md:h-80">
          <h2 className="font-semibold text-sm md:text-base mb-2 md:mb-3">Monthly Sales</h2>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {salesData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* DONUT CHART */}
        <div className="bg-white p-3 md:p-5 rounded-xl shadow h-60 md:h-80 flex flex-col items-center justify-center">
          <h2 className="font-semibold text-sm md:text-base mb-2 md:mb-3">Top Selling Items</h2>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={topItems}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
              >
                {topItems.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend
                iconSize={10}
                wrapperStyle={{ fontSize: "11px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* RECENT ORDERS */}
      <div className="bg-white p-3 md:p-5 rounded-xl shadow">
        <h2 className="font-semibold text-sm md:text-base mb-2 md:mb-3">Recent Orders</h2>

        {orders.slice(0, 5).map((o) => (
          <div
            key={o._id}
            className="flex justify-between border-b py-2 text-xs md:text-sm"
          >
            <span>{o.system}</span>
            <span>₹{o.total}</span>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-gray-400 text-sm">No Orders Found</p>
        )}
      </div>

    </div>
  );
};

export default Dashboard;