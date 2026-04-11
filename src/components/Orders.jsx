import { useEffect, useState } from "react";

// 🔥 LIVE API
const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

function Orders({ goBack }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(`${API}/orders`);
    const data = await res.json();

    // ✅ GROUP BY DATE
    const grouped = {};

    data.forEach((o) => {
      const day = new Date(o.date).toLocaleDateString();

      if (!grouped[day]) {
        grouped[day] = {
          day,
          total_orders: 0,
          total_revenue: 0,
          total_gst: 0,
        };
      }

      grouped[day].total_orders += 1;
      grouped[day].total_revenue += o.total;
      grouped[day].total_gst += o.total * 0.05;
    });

    setOrders(Object.values(grouped));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <button
        onClick={goBack}
        className="mb-4 bg-black text-white px-4 py-2 rounded-xl"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Orders Report</h1>

      <div className="bg-white rounded-2xl shadow p-4">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>Date</th>
              <th>Orders</th>
              <th>Revenue</th>
              <th>GST</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o, i) => (
              <tr key={i} className="border-b">
                <td>{o.day}</td>
                <td>{o.total_orders}</td>
                <td>₹{o.total_revenue}</td>
                <td>₹{o.total_gst}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="text-gray-400 mt-3">No Data Found</p>
        )}
      </div>

    </div>
  );
}

export default Orders;