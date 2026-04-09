import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

function Admin() {
  const [active, setActive] = useState("dashboard");
  const [orders, setOrders] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const data = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(data.reverse());
  };

  const deleteOrder = (id) => {
    const updated = orders.filter(o => o.id !== id);
    localStorage.setItem("orders", JSON.stringify(updated.reverse()));
    loadOrders();
  };

  const updateOrder = () => {
    const all = JSON.parse(localStorage.getItem("orders") || "[]");

    const updated = all.map(o =>
      o.id === editing.id ? editing : o
    );

    localStorage.setItem("orders", JSON.stringify(updated));
    setEditing(null);
    loadOrders();
  };

  const addItem = () => {
    setEditing({
      ...editing,
      items: [...editing.items, { name: "New Item", qty: 1, price: 0, image: "" }]
    });
  };

  const updateItem = (index, field, value) => {
    const items = [...editing.items];
    items[index][field] = value;

    const total = items.reduce((s, i) => s + i.qty * i.price, 0);

    setEditing({ ...editing, items, total });
  };

  const deleteItem = (index) => {
    const items = editing.items.filter((_, i) => i !== index);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);

    setEditing({ ...editing, items, total });
  };

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="flex">

      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1 p-5 bg-gray-100 h-screen overflow-auto">

        {/* DASHBOARD */}
        {active === "dashboard" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded shadow">
                <p>Total Orders</p>
                <h2 className="text-xl font-bold">{orders.length}</h2>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <p>Total Revenue</p>
                <h2 className="text-xl font-bold">₹{totalRevenue}</h2>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <p>Systems</p>
                <h2 className="text-xl font-bold">4 Active</h2>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {active === "orders" && (
          <div>
            <h1 className="text-2xl font-bold mb-4">All Invoices</h1>

            {orders.map(o => (
              <div key={o.id} className="bg-white p-4 mb-3 rounded shadow">

                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{o.systemId}</p>
                    <p className="text-xs">{o.time}</p>
                  </div>

                  <div className="flex gap-2">
                    <button onClick={() => setEditing(o)} className="text-blue-500">Edit</button>
                    <button onClick={() => deleteOrder(o.id)} className="text-red-500">Delete</button>
                  </div>
                </div>

                {o.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between text-sm mt-2">
                    <span>{i.name} x {i.qty}</span>
                    <span>₹{i.price * i.qty}</span>
                  </div>
                ))}

                <h3 className="font-bold mt-2">₹{o.total}</h3>
              </div>
            ))}
          </div>
        )}

        {/* EDIT MODAL */}
        {editing && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

            <div className="bg-white p-5 rounded w-[500px]">
              <h2 className="text-xl font-bold mb-3">Edit Invoice</h2>

              {editing.items.map((item, i) => (
                <div key={i} className="flex gap-2 mb-2">

                  <input
                    value={item.name}
                    onChange={(e) => updateItem(i, "name", e.target.value)}
                    className="border p-1 w-24"
                  />

                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => updateItem(i, "qty", Number(e.target.value))}
                    className="border p-1 w-14"
                  />

                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => updateItem(i, "price", Number(e.target.value))}
                    className="border p-1 w-20"
                  />

                  <button onClick={() => deleteItem(i)}>❌</button>
                </div>
              ))}

              <button onClick={addItem} className="bg-blue-500 text-white px-3 py-1 mt-2">+ Add Item</button>

              <h3 className="mt-3 font-bold">Total: ₹{editing.total}</h3>

              <div className="flex gap-2 mt-3">
                <button onClick={updateOrder} className="bg-green-500 text-white px-3 py-1">Save</button>
                <button onClick={() => setEditing(null)} className="bg-gray-400 px-3 py-1">Cancel</button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Admin;