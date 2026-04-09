import { useState, useEffect } from "react";
import CashierSidebar from "./Sidebar1";
import CashierDashboard from "./CashierDashboard";
import { LayoutDashboard, Package, ClipboardList } from "lucide-react";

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
// 🔥 BILLING (FINAL FIX)
/////////////////////////////////////////////////////

function Billing() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("sweets");
  const [search, setSearch] = useState("");
  const [barcode, setBarcode] = useState("");
  const [payment, setPayment] = useState("cash");

  const system = localStorage.getItem("user") || "system1";

  const products = [
    { id: 1, name: "Kaju Katli", price: 800, cat: "sweets", img: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png" },
    { id: 2, name: "Rasgulla", price: 30, cat: "sweets", img: "https://cdn-icons-png.flaticon.com/512/1046/1046790.png" },
    { id: 3, name: "Laddu", price: 400, cat: "sweets", img: "https://cdn-icons-png.flaticon.com/512/1046/1046786.png" },
    { id: 4, name: "Namkeen", price: 150, cat: "namkeen", img: "https://cdn-icons-png.flaticon.com/512/1046/1046785.png" },
    { id: 5, name: "Cold Drink", price: 50, cat: "beverages", img: "https://cdn-icons-png.flaticon.com/512/3050/3050154.png" },
  ];

  const filtered = products.filter(p =>
    p.cat === category &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const add = (p) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === p.id);
      if (exist) {
        return prev.map(i =>
          i.id === p.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const update = (id, type) => {
    setCart(prev =>
      prev.map(i => {
        if (i.id === id) {
          if (type === "inc") return { ...i, qty: i.qty + 1 };
          if (type === "dec" && i.qty > 1) return { ...i, qty: i.qty - 1 };
        }
        return i;
      })
    );
  };

  const remove = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  useEffect(() => {
    if (!barcode) return;
    const found = products.find(p => p.id.toString() === barcode);
    if (found) {
      add(found);
      setBarcode("");
    }
  }, [barcode]);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  const printInvoice = (bill) => {
    const win = window.open("", "PRINT", "height=600,width=400");
    win.document.write(`
      <html>
        <body style="font-family: monospace">
          <h2>🧾 Sweet Shop</h2>
          <p>${new Date().toLocaleString()}</p>
          <hr/>
          ${bill.items.map(i => `<div>${i.name} x ${i.qty} - ₹${i.price * i.qty}</div>`).join("")}
          <hr/>
          <h3>Total: ₹${bill.total.toFixed(2)}</h3>
        </body>
      </html>
    `);
    win.print();
  };

  // ✅ FINAL SAVE (BACKEND)
  const generateBill = async () => {
    if (cart.length === 0) return alert("Cart empty ❌");

    try {
      await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          cart,
          system
        })
      });

      printInvoice({ items: cart, total });

      setCart([]);
      alert("Bill Saved ✅");

    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <div className="flex gap-4 h-full">
      {/* UI SAME */}
      <div className="w-3/4 bg-white rounded-xl p-4">
        <div className="flex gap-3 mb-4">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search..." className="w-52 p-2 border rounded-lg" />
          <input value={barcode} onChange={(e) => setBarcode(e.target.value)} placeholder="📷 Scan Barcode" className="w-52 p-2 border border-blue-400 rounded-lg" />
        </div>

        <div className="flex gap-6 mb-4 text-sm font-semibold">
          {["sweets", "namkeen", "beverages"].map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`pb-1 ${category === c && "border-b-2 border-blue-500 text-blue-600"}`}>
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-3">
          {filtered.map(p => (
            <div key={p.id} className="border border-blue-400 rounded-xl p-3 shadow-md hover:scale-[1.03] transition">
              <img src={p.img} className="h-14 mx-auto mb-2" />
              <h3 className="text-sm font-semibold">{p.name}</h3>
              <p className="text-xs">₹{p.price}</p>
              <button onClick={() => add(p)} className="w-full mt-2 bg-blue-500 text-white rounded py-1">+ Add</button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-1/4 bg-[#0f172a] text-white rounded-xl p-4 flex flex-col">
        <h2 className="font-bold mb-3">Cart</h2>

        <div className="flex-1 overflow-auto">
          {cart.map(i => (
            <div key={i.id} className="mb-2">
              <div className="flex justify-between">
                <span>{i.name}</span>
                <button onClick={() => remove(i.id)}>❌</button>
              </div>
              <div className="flex justify-between">
                <span>{i.qty}</span>
                <span>₹{i.price * i.qty}</span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-2 text-lg">₹{total.toFixed(2)}</h2>

        <button onClick={generateBill} className="mt-3 bg-green-500 py-2 rounded">
          Generate Bill
        </button>
      </div>
    </div>
  );
}

/////////////////////////////////////////////////////
// 🔥 ORDERS (FINAL FIX)
/////////////////////////////////////////////////////

function Orders() {
  const [orders, setOrders] = useState([]);

  const system = localStorage.getItem("user") || "system1";

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:5000/orders");
    const data = await res.json();

    const filtered = data.filter(o => o.system === system);
    setOrders(filtered);
  };

  const deleteOrder = async (id) => {
    await fetch(`http://localhost:5000/orders/${id}`, {
      method: "DELETE"
    });
    fetchOrders();
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Orders</h1>

      {orders.map(o => (
        <div key={o._id} className="border p-3 mb-3 rounded shadow">
          <p className="text-sm">{new Date(o.date).toLocaleString()}</p>

          {o.items.map((item, idx) => (
            <p key={idx}>{item.name} x {item.qty}</p>
          ))}

          <h3 className="font-bold">₹{o.total}</h3>

          <button onClick={() => deleteOrder(o._id)} className="bg-red-500 text-white px-2 py-1 rounded">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}