import React, { useEffect, useState, useRef } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

function AdminPanel() {
  const [active, setActive] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [system, setSystem] = useState("system1");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const fileRef = useRef();

  const [editItem, setEditItem] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const [editOrder, setEditOrder] = useState(null);

  //////////////////////////////////////
  // FETCH
  //////////////////////////////////////
  useEffect(() => {
    if (active === "products" || active === "inventory") fetchProducts();
    if (active === "orders" || active === "reports") fetchOrders();
  }, [system, active]);

  const fetchProducts = async () => {
    const res = await fetch(`${API}/api/products?system=${system}`);
    const data = await res.json();
    setProducts(data || []);
  };

  const fetchOrders = async () => {
    const res = await fetch(`${API}/orders?system=${system}`);
    const data = await res.json();
    setOrders(data || []);
  };

  //////////////////////////////////////
  // PRODUCT
  //////////////////////////////////////
  const addProduct = async () => {
    if (!name || !price) return alert("Enter name & price");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("system", system);
    if (image) formData.append("image", image);

    await fetch(`${API}/api/products`, {
      method: "POST",
      body: formData,
    });

    setName("");
    setPrice("");
    setImage(null);
    if (fileRef.current) fileRef.current.value = "";

    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await fetch(`${API}/api/products/${id}`, { method: "DELETE" });
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const handleEdit = (p) => {
    setEditItem(p);
    setEditName(p.name);
    setEditPrice(p.price);
  };

  const updateProduct = async () => {
    await fetch(`${API}/api/products/${editItem._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName, price: editPrice }),
    });

    setEditItem(null);
    fetchProducts();
  };

  //////////////////////////////////////
  // ORDERS
  //////////////////////////////////////
  const deleteOrder = async (id) => {
    await fetch(`${API}/orders/${id}`, { method: "DELETE" });
    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  const updateOrder = async () => {
    await fetch(`${API}/orders/${editOrder._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: editOrder.items }),
    });

    setEditOrder(null);
    fetchOrders();
  };

  //////////////////////////////////////
  return (
    <div className="flex h-screen overflow-hidden">

      {/* ANIMATIONS */}
      <style>{`
        .fade-in {
          animation: fadeIn 0.5s ease;
        }
        @keyframes fadeIn {
          from {opacity: 0; transform: translateY(10px);}
          to {opacity: 1; transform: translateY(0);}
        }

        .modal-pop {
          animation: pop 0.3s ease;
        }
        @keyframes pop {
          from {transform: scale(0.8); opacity:0;}
          to {transform: scale(1); opacity:1;}
        }
      `}</style>

      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 pt-16 md:p-6 fade-in">

        {active === "dashboard" && <Dashboard system={system} />}

        {/* PRODUCTS */}
        {active === "products" && (
          <div className="fade-in">

            <select
              value={system}
              onChange={(e) => setSystem(e.target.value)}
              className="mb-4 px-4 py-2 border-2 border-blue-900 rounded-full w-full md:w-auto"
            >
              <option value="system1">System 1</option>
              <option value="system2">System 2</option>
            </select>

            <h2 className="text-xl font-bold mb-4">Add Product</h2>

            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <input
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 px-4 border-2 border-blue-900 rounded-full w-full focus:scale-105 transition"
              />

              <input
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="h-10 px-4 border-2 border-blue-900 rounded-full w-full focus:scale-105 transition"
              />

              <input
                type="file"
                ref={fileRef}
                onChange={(e) => setImage(e.target.files[0])}
                className="h-10 px-2 border-2 border-blue-900 rounded-full w-full"
              />

              <button
                onClick={addProduct}
                className="h-10 px-6 rounded-full text-white bg-[#1e293b] w-full md:w-auto hover:scale-110 transition"
              >
                Add
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="bg-white rounded-xl p-3 shadow-md hover:scale-110 hover:shadow-xl transition"
                >
                  {p.image && (
                    <img
                      src={`${API}${p.image}`}
                      className="h-28 w-full object-contain mb-2"
                    />
                  )}

                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-sm text-gray-600">{p.price}</p>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleEdit(p)}
                      className="flex-1 bg-[#1e293b] text-white py-1 rounded hover:scale-105 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(p._id)}
                      className="flex-1 bg-red-500 text-white py-1 rounded hover:scale-105 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS */}
        {active === "orders" && (
          <div className="fade-in">
            <h2 className="text-xl font-bold mb-4">Orders / Invoices</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {orders.map((o) => (
                <div
                  key={o._id}
                  className="bg-white p-4 rounded-xl shadow hover:scale-105 hover:shadow-lg transition"
                >
                  <p className="text-xs text-gray-500">
                    {new Date(o.date).toLocaleString()}
                  </p>

                  <hr className="my-2" />

                  {o.items?.map((i, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{i.name}</span>
                      <span>x{i.qty}</span>
                    </div>
                  ))}

                  <hr className="my-2" />

                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{o.total}</span>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => setEditOrder(o)}
                      className="flex-1 bg-[#1e293b] text-white py-1 rounded hover:scale-105 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteOrder(o._id)}
                      className="flex-1 bg-red-500 text-white py-1 rounded hover:scale-105 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INVENTORY */}
        {active === "inventory" && (
          <div className="fade-in grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white p-4 rounded-xl shadow hover:scale-105 hover:shadow-lg transition"
              >
                {p.image && (
                  <img
                    src={`${API}${p.image}`}
                    className="h-20 w-full object-contain mb-2"
                  />
                )}

                <h3>{p.name}</h3>
                <p>{p.price}</p>

                <p className="text-sm text-gray-500">
                  Stock: {p.stock ?? Math.floor(Math.random() * 50)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* REPORTS */}
        {active === "reports" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 fade-in">
            <div className="bg-white p-5 rounded-xl shadow hover:scale-105 transition">
              <h3>Total Orders</h3>
              <p className="text-2xl font-bold">{orders.length}</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow hover:scale-105 transition">
              <h3>Total Sales</h3>
              <p className="text-2xl font-bold">
                ₹{orders.reduce((s, o) => s + o.total, 0)}
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow hover:scale-105 transition">
              <h3>Products</h3>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </div>
        )}

        {/* STAFF */}
        {active === "staff" && (
          <div className="fade-in grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow hover:scale-105 transition">
              <h3>Ravi</h3>
              <p className="text-sm text-gray-500">Cashier</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow hover:scale-105 transition">
              <h3>Priya</h3>
              <p className="text-sm text-gray-500">Manager</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow hover:scale-105 transition">
              <h3>Amit</h3>
              <p className="text-sm text-gray-500">Helper</p>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {active === "settings" && (
          <div className="bg-white p-5 rounded-xl shadow w-full md:w-96 fade-in">
            <input className="border p-2 w-full mb-3" defaultValue="Sweet Shop" />
            <input className="border p-2 w-full mb-3" defaultValue="5% GST" />
            <button className="bg-[#1e293b] text-white px-4 py-2 rounded hover:scale-105 transition">
              Save
            </button>
          </div>
        )}

      </div>

      {/* MODAL */}
      {editOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-5 rounded w-96 modal-pop">
            <h2 className="mb-3 font-bold">Edit Invoice</h2>

            {editOrder.items.map((item, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input className="border p-1 w-1/2"/>
                <input className="border p-1 w-1/4"/>
                <input className="border p-1 w-1/4"/>
              </div>
            ))}

            <button
              onClick={updateOrder}
              className="bg-blue-900 text-white w-full py-2 mt-3 hover:scale-105 transition"
            >
              Save
            </button>

            <button
              onClick={() => setEditOrder(null)}
              className="w-full mt-2"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;