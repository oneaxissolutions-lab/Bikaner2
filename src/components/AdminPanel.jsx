import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

function AdminPanel() {
  const [active, setActive] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [system, setSystem] = useState("all");

  useEffect(() => {
    fetchOrders();
  }, [system]);

  // ✅ FETCH ORDERS
  const fetchOrders = async () => {
    try {
      let url = "http://localhost:5000/orders";

      if (system !== "all") {
        url += `?system=${system}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      setOrders(data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ DELETE ORDER
  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/orders/${id}`, {
      method: "DELETE",
    });
    fetchOrders();
  };

  // ✅ EDIT TOTAL
  const editOrder = async (order) => {
    const newTotal = prompt("Enter new total", order.total);
    if (!newTotal) return;

    await fetch(`http://localhost:5000/orders/${order._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...order,
        total: Number(newTotal),
      }),
    });

    fetchOrders();
  };

  // ✅ 🔥 UPDATE QTY (+ / -)
  const updateQty = async (order, item, change) => {
    const updatedItems = order.items.map(i => {
      if (i.id === item.id) {
        const newQty = i.qty + change;
        return { ...i, qty: newQty < 1 ? 1 : newQty };
      }
      return i;
    });

    const newTotal = updatedItems.reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    );

    await fetch(`http://localhost:5000/orders/${order._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...order,
        items: updatedItems,
        total: newTotal,
      }),
    });

    fetchOrders();
  };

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
          <option value="admin">Admin</option>
        </select>

        {/* DASHBOARD */}
        {active === "dashboard" && <Dashboard system={system} />}

        {/* ORDERS */}
        {active === "orders" && (
          <div>
            <h1 className="text-xl font-bold mb-4">Orders</h1>

            {orders.map((o) => (
              <div key={o._id} className="bg-white p-4 mb-4 rounded-xl shadow">

                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{o.system}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(o.date).toLocaleString()}
                  </span>
                </div>

                {/* ITEMS */}
                {o.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm mb-1">

                    <span>{i.name}</span>

                    <div className="flex items-center gap-2">
                      {/* ➖ */}
                      <button
                        onClick={() => updateQty(o, i, -1)}
                        className="bg-gray-300 px-2 rounded"
                      >
                        -
                      </button>

                      <span>{i.qty}</span>

                      {/* ➕ */}
                      <button
                        onClick={() => updateQty(o, i, 1)}
                        className="bg-gray-300 px-2 rounded"
                      >
                        +
                      </button>

                      <span className="ml-3">₹{i.price * i.qty}</span>
                    </div>

                  </div>
                ))}

                {/* TOTAL */}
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
                    onClick={() => deleteOrder(o._id)}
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