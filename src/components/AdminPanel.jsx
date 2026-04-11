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
  const [reportSystem, setReportSystem] = useState("all");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const fileRef = useRef();

  const [editItem, setEditItem] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const [editOrder, setEditOrder] = useState(null);

  //////////////////////////////////////
  useEffect(() => {
    if (active === "products" || active === "inventory") fetchProducts();
    if (active === "orders" || active === "reports") fetchOrders();
  }, [system, active]);

  //////////////////////////////////////
  // ✅ FIXED PRODUCTS (ALL SYSTEM SUPPORT)
  const fetchProducts = async () => {
  try {
    const url =
      system === "all"
        ? `${API}/api/products`
        : `${API}/api/products?system=${system}`;

    const res = await fetch(url);
    let data = await res.json();

    // 🔥 FIX: agar empty aaye toh all products load karo
  const fetchProducts = async () => {
  try {
    const url =
      system === "all"
        ? `${API}/api/products`
        : `${API}/api/products?system=${system}`;

    const res = await fetch(url);
    const data = await res.json();

    setProducts(data || []);
  } catch (err) {
    console.log(err);
    setProducts([]);
  }
};

    setProducts(data || []);
  } catch (err) {
    console.log(err);
    setProducts([]);
  }
};
  const fetchOrders = async () => {
    const res = await fetch(`${API}/orders`);
    const data = await res.json();
    setOrders(data || []);
  };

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
  const deleteOrder = async (id) => {
    await fetch(`${API}/orders/${id}`, { method: "DELETE" });
    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  // ✅ FIX TOTAL UPDATE
  const updateOrder = async () => {
    const newTotal = editOrder.items.reduce(
      (sum, i) => sum + (i.price || 0) * (i.qty || 0),
      0
    );

    await fetch(`${API}/orders/${editOrder._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: editOrder.items,
        total: newTotal,
      }),
    });

    setEditOrder(null);
    fetchOrders();
  };

  //////////////////////////////////////
  const printInvoice = (order) => {
    const win = window.open("", "_blank");
    win.document.write(`
      <h2>Invoice</h2>
      ${order.items.map(i => `<p>${i.name} x ${i.qty}</p>`).join("")}
      <h3>Total: ₹${order.total}</h3>
    `);
    win.print();
  };

  //////////////////////////////////////
  const filteredOrders = orders.filter((o) => {
    const d = new Date(o.date);

    if (reportSystem !== "all" && o.system !== reportSystem) return false;
    if (month && d.getMonth() + 1 !== Number(month)) return false;
    if (year && d.getFullYear() !== Number(year)) return false;

    return true;
  });

  //////////////////////////////////////
  return (
    <div className="flex h-screen overflow-hidden">

      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1 overflow-y-auto bg-gray-50 p-4 pt-16 md:p-6">

        {active === "dashboard" && <Dashboard system={system} />}

        {/* PRODUCTS */}
        {active === "products" && (
          <>
            <select
              value={system}
              onChange={(e) => setSystem(e.target.value)}
              className="mb-4 px-4 py-2 border-2 border-blue-900 rounded-full w-full md:w-auto"
            >
              <option value="system1">System 1</option>
              <option value="system2">System 2</option>
              <option value="system3">System 3</option>
              <option value="system4">System 4</option>
              <option value="all">All Systems</option>
            </select>

            <h2 className="text-xl font-bold mb-4">Add Product</h2>

            <div className="flex flex-col md:flex-row gap-3 mb-6">
              <input placeholder="Product Name" value={name} onChange={(e)=>setName(e.target.value)} className="h-10 px-4 border-2 border-blue-900 rounded-full w-full"/>
              <input placeholder="Price" value={price} onChange={(e)=>setPrice(e.target.value)} className="h-10 px-4 border-2 border-blue-900 rounded-full w-full"/>
              <input type="file" ref={fileRef} onChange={(e)=>setImage(e.target.files[0])} className="h-10 px-2 border-2 border-blue-900 rounded-full w-full"/>
              <button onClick={addProduct} className="h-10 px-6 rounded-full text-white bg-[#1e293b] w-full md:w-auto">Add</button>
            </div>

            {/* ✅ SAME UI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <div key={p._id} className="bg-white rounded-xl p-3 shadow-md">
                  {p.image && (
                    <img src={`${API}${p.image}`} className="h-28 w-full object-contain mb-2"/>
                  )}
                  <h3>{p.name}</h3>
                  <p>{p.price}</p>

                  <div className="flex gap-2 mt-2">
                    <button onClick={() => handleEdit(p)} className="flex-1 bg-[#1e293b] text-white py-1 rounded">Edit</button>
                    <button onClick={() => deleteProduct(p._id)} className="flex-1 bg-red-500 text-white py-1 rounded">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {active === "inventory" && (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

    {(products.length > 0 ? products : []).map((p) => (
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
        <p>₹{p.price}</p>

        <p className="text-sm text-gray-500">
          Stock: {p.stock ?? 0}
        </p>
      </div>
    ))}

    {/* 🔥 DEBUG */}
    {products.length === 0 && (
      <p className="col-span-full text-center text-red-500">
        No products found (check backend system field)
      </p>
    )}

  </div>
)}

        {/* ORDERS */}
        {active === "orders" && (
          <>
            <h2 className="text-xl font-bold mb-4">Invoices</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {orders.map((o) => (
                <div key={o._id} className="bg-white p-4 rounded-xl shadow">
                  <p className="text-xs text-gray-500">
                    {new Date(o.date).toLocaleString()}
                  </p>

                  <hr className="my-2"/>

                  {o.items.map((i, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{i.name}</span>
                      <span>x{i.qty}</span>
                    </div>
                  ))}

                  <hr className="my-2"/>

                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>₹{o.total}</span>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button onClick={() => setEditOrder(o)} className="flex-1 bg-[#1e293b] text-white py-1 rounded">Edit</button>
                    <button onClick={() => deleteOrder(o._id)} className="flex-1 bg-red-500 text-white py-1 rounded">Delete</button>
                    <button onClick={() => printInvoice(o)} className="flex-1 bg-green-600 text-white py-1 rounded">Print</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* REPORTS */}
        {active === "reports" && (
          <>
            <div className="flex gap-2 mb-4 flex-wrap">

              <select value={reportSystem} onChange={(e)=>setReportSystem(e.target.value)} className="border p-2 rounded">
                <option value="all">All Systems</option>
                <option value="system1">System 1</option>
                <option value="system2">System 2</option>
                <option value="system3">System 3</option>
                <option value="system4">System 4</option>
              </select>

              <select onChange={(e)=>setMonth(e.target.value)} className="border p-2 rounded">
                <option value="">Month</option>
                {[...Array(12)].map((_,i)=><option key={i} value={i+1}>{i+1}</option>)}
              </select>

              <select onChange={(e)=>setYear(e.target.value)} className="border p-2 rounded">
                <option value="">Year</option>
                {[2023,2024,2025,2026].map(y=><option key={y}>{y}</option>)}
              </select>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-white p-4 rounded shadow">
                <h3>Total Orders</h3>
                <p className="text-xl font-bold">{filteredOrders.length}</p>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <h3>Total Sales</h3>
                <p className="text-xl font-bold">₹{filteredOrders.reduce((s,o)=>s+o.total,0)}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredOrders.map(o=>(
                <div key={o._id} className="bg-white p-4 rounded shadow">
                  <p>{new Date(o.date).toLocaleString()}</p>
                  <p>₹{o.total}</p>

                  {o.items.map((i,idx)=>(
                    <div key={idx}>{i.name} x{i.qty}</div>
                  ))}

                  <div className="flex gap-2 mt-2">
                    <button onClick={()=>setEditOrder(o)} className="bg-blue-900 text-white px-2 py-1 rounded">Edit</button>
                    <button onClick={()=>deleteOrder(o._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* STAFF */}
        {active === "staff" && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <h3>Ravi</h3>
              <p className="text-sm text-gray-500">Cashier</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <h3>Priya</h3>
              <p className="text-sm text-gray-500">Manager</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <h3>Amit</h3>
              <p className="text-sm text-gray-500">Helper</p>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {active === "settings" && (
          <div className="bg-white p-5 rounded-xl shadow w-full md:w-96">
            <input className="border p-2 w-full mb-3" defaultValue="Sweet Shop" />
            <input className="border p-2 w-full mb-3" defaultValue="5% GST" />
            <button className="bg-[#1e293b] text-white px-4 py-2 rounded">
              Save
            </button>
          </div>
        )}

      </div>

      {/* EDIT MODAL */}
      {editOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-5 rounded w-96">
            {editOrder.items.map((item,i)=>(
              <div key={i} className="flex gap-2 mb-2">
                <input value={item.name} onChange={(e)=>{
                  const u=[...editOrder.items]; u[i].name=e.target.value;
                  setEditOrder({...editOrder,items:u});
                }} className="border w-1/2"/>

                <input value={item.price} onChange={(e)=>{
                  const u=[...editOrder.items]; u[i].price=Number(e.target.value);
                  setEditOrder({...editOrder,items:u});
                }} className="border w-1/4"/>

                <input value={item.qty} type="number" onChange={(e)=>{
                  const u=[...editOrder.items]; u[i].qty=Number(e.target.value);
                  setEditOrder({...editOrder,items:u});
                }} className="border w-1/4"/>
              </div>
            ))}

            <button onClick={updateOrder} className="bg-blue-900 text-white w-full py-2">Save</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminPanel;