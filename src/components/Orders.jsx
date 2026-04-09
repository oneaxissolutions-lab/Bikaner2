import { useEffect, useState } from "react";

function Orders({ goBack }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/reports/daily")
      .then(res => res.json())
      .then(setOrders);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <button
        onClick={goBack}
        className="mb-4 bg-black text-white px-4 py-2 rounded-xl"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Orders</h1>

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
      </div>

    </div>
  );
}

export default Orders;