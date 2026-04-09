import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

function AdminPanel() {
  const [active, setActive] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [system, setSystem] = useState("all");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5000/orders");
    const data = await res.json();
    setOrders(data);
  };

  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/orders/${id}`, {
      method: "DELETE",
    });
    fetchOrders();
  };

  const editOrder = async (order) => {
    const newTotal = prompt("Enter new total", order.total);
    if (!newTotal) return;

    await fetch(`http://localhost:5000/orders/${order.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...order, total: Number(newTotal) }),
    });

    fetchOrders();
  };

  const filteredOrders =
    system === "all"
      ? orders
      : orders.filter((o) => o.systemId === system);

  return (
    <div className="flex">
      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1 p-5 bg-gray-100 h-screen overflow-auto">

        {/* SYSTEM FILTER */}
        <select
          value={system}
          onChange={(e) => setSystem(e.target.value)}
          className="mb-4 px-3 py-2 bg-white rounded shadow"
        >
          <option value="all">All Systems</option>
          <option value="system1">System 1</option>
          <option value="system2">System 2</option>
          <option value="system3">System 3</option>
          <option value="system4">System 4</option>
        </select>

        {/* DASHBOARD */}
        {active === "dashboard" && <Dashboard system={system} />}

        {/* INVOICES */}
        {active === "orders" && (
          <div>
            <h1 className="text-xl font-bold mb-4">Invoices</h1>

            {filteredOrders.map((o) => (
              <div key={o.id} className="bg-white p-4 mb-4 rounded-xl shadow">

                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{o.systemId}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(o.time).toLocaleString()}
                  </span>
                </div>

                {o.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>{i.name} x {i.qty}</span>
                    <span>₹{i.price * i.qty}</span>
                  </div>
                ))}

                <div className="flex justify-between mt-2 font-bold">
                  <span>Total</span>
                  <span>₹{o.total}</span>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => editOrder(o)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteOrder(o.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminPanel;