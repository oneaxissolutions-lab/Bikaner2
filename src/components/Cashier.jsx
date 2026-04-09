import { useState, useEffect } from "react";
import CashierSidebar from "./Sidebar1";
import CashierDashboard from "./CashierDashboard";
import { LayoutDashboard, Package, ClipboardList } from "lucide-react";

// 🔥 LIVE API
const API = "https://bikaner2.onrender.com";

function Cashier() {
  const [active, setActive] = useState("dashboard");

  const menu = [
    { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "billing", label: "Billing", icon: <Package size={18} /> },
    { name: "orders", label: "Orders", icon: <ClipboardList size={18} /> },
  ];

  return (
    <div className="flex">
      <CashierSidebar active={active} setActive={setActive} menu={menu} />
      <div className="flex-1 h-screen bg-white p-3 overflow-auto">
        {active === "dashboard" && <CashierDashboard />}
        {active === "billing" && <Billing />}
        {active === "orders" && <Orders />}
      </div>
    </div>
  );
}

export default Cashier;

/////////////////////////////////////////////////////
// 🔥 BILLING (LIVE BACKEND FIX)
/////////////////////////////////////////////////////

function Billing() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("sweets");
  const [search, setSearch] = useState("");
  const [barcode, setBarcode] = useState("");

  const system = localStorage.getItem("user") || "system1";

  const products = [
    { id: 1, name: "Kaju Katli", price: 800, cat: "sweets" },
    { id: 2, name: "Rasgulla", price: 30, cat: "sweets" },
    { id: 3, name: "Laddu", price: 400, cat: "sweets" },
    { id: 4, name: "Namkeen", price: 150, cat: "namkeen" },
    { id: 5, name: "Cold Drink", price: 50, cat: "beverages" },
  ];

  const filtered = products.filter(
    (p) =>
      p.cat === category &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const add = (p) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.id === p.id);
      if (exist) {
        return prev.map((i) =>
          i.id === p.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const remove = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  // ✅ SAVE BILL (LIVE BACKEND)
  const generateBill = async () => {
    if (cart.length === 0) return alert("Cart empty ❌");

    try {
      await fetch(`${API}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart,
          system,
        }),
      });

      setCart([]);
      alert("Bill Saved ✅");
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <div className="flex gap-4 h-full">
      <div className="w-3/4 bg-white rounded-xl p-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="p-2 border mb-3"
        />

        <div className="grid grid-cols-4 gap-3">
          {filtered.map((p) => (
            <div key={p.id} className="border p-3 rounded">
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              <button onClick={() => add(p)}>Add</button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-1/4 bg-black text-white p-3">
        <h2>Cart</h2>

        {cart.map((i) => (
          <div key={i.id}>
            {i.name} x {i.qty}
            <button onClick={() => remove(i.id)}>X</button>
          </div>
        ))}

        <h2>Total: ₹{total}</h2>

        <button onClick={generateBill}>Generate</button>
      </div>
    </div>
  );
}

/////////////////////////////////////////////////////
// 🔥 ORDERS (LIVE BACKEND FIX)
/////////////////////////////////////////////////////

function Orders() {
  const [orders, setOrders] = useState([]);
  const system = localStorage.getItem("user") || "system1";

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch(`${API}/orders`);
    const data = await res.json();

    const filtered = data.filter((o) => o.system === system);
    setOrders(filtered);
  };

  const deleteOrder = async (id) => {
    await fetch(`${API}/orders/${id}`, {
      method: "DELETE",
    });
    fetchOrders();
  };

  return (
    <div className="p-4">
      <h1>Orders</h1>

      {orders.map((o) => (
        <div key={o._id}>
          <p>{new Date(o.date).toLocaleString()}</p>

          {o.items.map((item, idx) => (
            <p key={idx}>
              {item.name} x {item.qty}
            </p>
          ))}

          <h3>₹{o.total}</h3>

          <button onClick={() => deleteOrder(o._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}