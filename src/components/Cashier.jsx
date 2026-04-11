import { useEffect, useState, useRef } from "react";
import CashierSidebar from "./Sidebar1";
import CashierDashboard from "./CashierDashboard";
import logo from "../assets/logo.png";
import { Html5QrcodeScanner } from "html5-qrcode";
import { LayoutDashboard, Package, ClipboardList, BarChart } from "lucide-react";

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

/* ─── Global animation styles injected once ─── */
const STYLES = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes popIn {
    0%   { opacity: 0; transform: scale(0.88); }
    70%  { transform: scale(1.04); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(40px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-30px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes pulse-badge {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.25); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% 0; }
    100% { background-position:  200% 0; }
  }
  @keyframes cartBounce {
    0%, 100% { transform: translateY(0); }
    30%       { transform: translateY(-6px); }
    60%       { transform: translateY(-3px); }
  }

  .anim-fade-slide  { animation: fadeSlideUp  0.45s ease both; }
  .anim-fade        { animation: fadeIn        0.35s ease both; }
  .anim-pop         { animation: popIn         0.4s  cubic-bezier(.34,1.56,.64,1) both; }
  .anim-slide-right { animation: slideInRight  0.4s  ease both; }
  .anim-slide-left  { animation: slideInLeft   0.35s ease both; }

  .product-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0,0,0,0.12);
  }
  .product-card:active {
    transform: scale(0.97);
  }

  .add-btn {
    transition: background 0.18s, transform 0.15s;
    position: relative;
    overflow: hidden;
  }
  .add-btn:hover  { transform: scale(1.03); }
  .add-btn:active { transform: scale(0.95); }
  .add-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%);
    background-size: 200% 100%;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .add-btn:hover::after {
    opacity: 1;
    animation: shimmer 0.6s ease;
  }

  .cart-row {
    transition: background 0.15s;
    animation: fadeSlideUp 0.3s ease both;
  }
  .cart-row:hover { background: rgba(255,255,255,0.07); border-radius: 8px; }

  .qty-btn {
    transition: transform 0.15s, background 0.15s;
  }
  .qty-btn:active { transform: scale(0.85); }

  .print-btn {
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .print-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  }
  .print-btn:active { transform: scale(0.97); }

  .clear-btn {
    transition: background 0.2s, transform 0.15s;
  }
  .clear-btn:active { transform: scale(0.97); }

  .scan-btn {
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .scan-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(30,66,159,0.3);
  }
  .scan-btn:active { transform: scale(0.96); }

  .badge-bounce { animation: pulse-badge 0.35s ease; }

  .cart-icon-bounce { animation: cartBounce 0.4s ease; }

  .search-input {
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .search-input:focus {
    box-shadow: 0 0 0 3px rgba(30,66,159,0.15);
    outline: none;
  }

  .order-card {
    animation: fadeSlideUp 0.4s ease both;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .order-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  }

  .drawer-overlay { animation: fadeIn 0.25s ease both; }
`;

/////////////////////////////////////////////////////
// MAIN
/////////////////////////////////////////////////////

function Cashier() {
  const [active, setActive] = useState("dashboard");
  const [system, setSystem] = useState(localStorage.getItem("system") || "system1");

  // inject styles once
  useEffect(() => {
    if (document.getElementById("cashier-anim-styles")) return;
    const tag = document.createElement("style");
    tag.id = "cashier-anim-styles";
    tag.textContent = STYLES;
    document.head.appendChild(tag);
  }, []);

 const menu = [
  { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { name: "billing",   label: "Billing",   icon: <Package size={18} /> },
  { name: "orders",    label: "Orders",    icon: <ClipboardList size={18} /> },
  { name: "reports",   label: "Reports",   icon: <BarChart size={18} /> }, // ✅ ADD THIS
];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <CashierSidebar active={active} setActive={setActive} menu={menu} />
      <div className="flex-1 overflow-auto">
        {active === "dashboard" && <CashierDashboard system={system} />}
        {active === "billing"   && <Billing key="billing" system={system} />}
        {active === "orders"    && <Orders  key="orders"  system={system} />}
        {active === "reports" && <Reports system={system} />}
      </div>
    </div>
  );
}

export default Cashier;

/////////////////////////////////////////////////////
// BILLING
/////////////////////////////////////////////////////

function Billing({ system }) {
  const [cart, setCart]           = useState([]);
  const [products, setProducts]   = useState([]);
  const [search, setSearch]       = useState("");
  const [showCart, setShowCart]   = useState(false);
  const [isMobile, setIsMobile]   = useState(window.innerWidth < 1024);
  const [addedId, setAddedId]     = useState(null);   // for flash feedback
  const [badgeBounce, setBadge]   = useState(false);
  const [cartIconBounce, setCartBounce] = useState(false);
  const prevCount = useRef(0);

  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  useEffect(() => {
    const load = async () => {
      const res  = await fetch(`${API}/api/products?system=${system}`);
      const data = await res.json();
      setProducts(data || []);
    };
    load();
    const t = setInterval(load, 2000);
    return () => clearInterval(t);
  }, [system]);

  useEffect(() => {
    let scanner = new Html5QrcodeScanner("reader", { fps: 5, qrbox: { width: 200, height: 100 } });
    scanner.render(
      (text) => {
        setSearch(text);
        scanner.clear();
        document.getElementById("reader").style.display = "none";
      },
      () => {}
    );
    return () => scanner.clear().catch(() => {});
  }, []);

  const filtered = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // Badge & cart icon bounce when count increases
  useEffect(() => {
    if (cartCount > prevCount.current) {
      setBadge(true);
      setCartBounce(true);
      setTimeout(() => setBadge(false), 400);
      setTimeout(() => setCartBounce(false), 450);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  const add = (p) => {
    setCart((prev) => {
      const exist = prev.find((i) => i._id === p._id);
      return exist
        ? prev.map((i) => i._id === p._id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...p, qty: 1 }];
    });
    setAddedId(p._id);
    setTimeout(() => setAddedId(null), 600);
    if (isMobile) setShowCart(true);
  };

  const inc = (id) => setCart((prev) =>
    prev.map((i) => i._id === id ? { ...i, qty: i.qty + 1 } : i)
  );
  const dec = (id) => setCart((prev) =>
    prev.map((i) => i._id === id ? { ...i, qty: i.qty - 1 } : i).filter((i) => i.qty > 0)
  );
  const clearCart = () => setCart([]);

  const total  = cart.reduce((s, i) => s + (i.priceValue || parseFloat(i.price) || 0) * i.qty, 0);
  const billNo = Math.floor(Math.random() * 100000);

 const printBill = async () => {
  if (!cart.length) return alert("Cart is empty ❌");

  // save order
  await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: cart.map((i) => ({
        ...i,
        priceValue: i.priceValue || parseFloat(i.price)
      })),
      system,
    }),
  });

  const billNo = Math.floor(Math.random() * 100000);

  const content = `
    <div style="font-family: Arial; padding: 20px;">
      
      <!-- LOGO -->
      <div style="text-align:center; margin-bottom:10px;">
        <img src="${logo}" width="70" />
      </div>

      <h2 style="text-align:center; margin:0;">Bikaner Sweet Shop</h2>
      <p style="text-align:center; font-size:12px; margin:4px 0;">
        ${new Date().toLocaleString()} | ${system}
      </p>

      <hr/>

      <table style="width:100%; border-collapse:collapse; font-size:13px;">
        <thead>
          <tr>
            <th style="border:1px solid #ccc; padding:6px;">#</th>
            <th style="border:1px solid #ccc; padding:6px;">Item</th>
            <th style="border:1px solid #ccc; padding:6px;">Qty</th>
            <th style="border:1px solid #ccc; padding:6px;">Price</th>
            <th style="border:1px solid #ccc; padding:6px;">Total</th>
          </tr>
        </thead>

        <tbody>
          ${cart.map((i, idx) => `
            <tr>
              <td style="border:1px solid #ccc; padding:6px;">${idx + 1}</td>
              <td style="border:1px solid #ccc; padding:6px;">${i.name}</td>
              <td style="border:1px solid #ccc; padding:6px;">${i.qty}</td>
              <td style="border:1px solid #ccc; padding:6px;">${i.price}</td>
              <td style="border:1px solid #ccc; padding:6px;">
                ₹${i.qty * (i.priceValue || parseFloat(i.price))}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h3 style="text-align:right; margin-top:10px;">
        Grand Total: ₹${cart.reduce(
          (s, i) => s + (i.priceValue || parseFloat(i.price)) * i.qty,
          0
        )}
      </h3>

      <p style="text-align:center; font-size:12px; margin-top:20px;">
        Thank you! Visit again 🙏
      </p>

    </div>
  `;

  const win = window.open("", "", "width=400,height=600");
  win.document.write(content);
  win.document.close();
  win.print();

  clearCart();
  setShowCart(false);
};
 

   

  return (
    <div className="flex flex-col lg:flex-row h-full">

      {/* ══ LEFT — Products ══ */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 px-5 pt-20 pb-4 bg-gray-50 border-b border-gray-200 lg:pt-5 anim-slide-left">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product..."
            className="search-input h-10 px-4 w-full sm:w-56 border-2 border-blue-900 rounded-full text-sm bg-white"
          />

          <button
            onClick={() => {
              const el = document.getElementById("reader");
              el.style.display = el.style.display === "block" ? "none" : "block";
            }}
            className="scan-btn h-10 px-5 bg-[#1e293b] text-white rounded-full text-sm hover:bg-blue-800 w-full sm:w-auto"
          >
            Scan Barcode
          </button>

          {/* Mobile cart button */}
          <button
            onClick={() => setShowCart(true)}
            className={`scan-btn lg:hidden h-10 px-5 bg-[#1e293b] text-white rounded-full text-sm w-full sm:w-auto flex items-center justify-center gap-2 ${cartIconBounce ? "cart-icon-bounce" : ""}`}
          >
            🧾 Cart
            {cartCount > 0 && (
              <span className={`bg-white text-blue-900 font-bold text-xs rounded-full w-5 h-5 flex items-center justify-center ${badgeBounce ? "badge-bounce" : ""}`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div id="reader" className="hidden px-5 pt-2"></div>

        {/* Products grid */}
        <div className="flex-1 overflow-y-auto px-4 pt-4 lg:pt-5 pb-24 lg:pb-6">
          {filtered.length === 0 && (
            <p className="text-gray-400 text-sm text-center mt-10 anim-fade">No products found</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((p, idx) => (
              <div
                key={p._id}
                className="product-card bg-white shadow-lg rounded-2xl p-3 flex flex-col anim-fade-slide"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {p.image ? (
                  <img
                    src={`${API}${p.image}`}
                    className="h-28 w-full object-contain rounded-xl mb-3"
                    alt={p.name}
                  />
                ) : (
                  <div className="h-28 w-full rounded-xl mb-3 bg-blue-50 flex items-center justify-center text-3xl">
                    🛍️
                  </div>
                )}
                <h3 className="font-semibold text-sm truncate text-gray-800">{p.name}</h3>
                <p className="text-gray-500 text-xs mt-0.5 mb-3">{p.price}</p>
                <button
                  onClick={() => add(p)}
                  className={`add-btn mt-auto py-2 rounded-xl text-sm text-white font-medium ${
                    addedId === p._id
                      ? "bg-green-500"
                      : "bg-blue-900 hover:bg-blue-800"
                  }`}
                  style={{ transition: "background 0.25s" }}
                >
                  {addedId === p._id ? "✓ Added" : "+ Add"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ MOBILE — Bottom drawer cart ══ */}
      {showCart && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden drawer-overlay"
          onClick={() => setShowCart(false)}
        />
      )}

      <div
        className={`
          lg:hidden fixed bottom-0 left-0 right-0 z-30
          bg-blue-900 text-white flex flex-col
          rounded-t-2xl
          transition-transform duration-300 ease-out
          ${showCart ? "translate-y-0" : "translate-y-full"}
        `}
        style={{ maxHeight: "80vh" }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-blue-700">
          <span className="font-bold text-sm">🧾 Cart</span>
          <button onClick={() => setShowCart(false)} className="text-white text-xl leading-none transition-transform hover:rotate-90 duration-200">✕</button>
        </div>

        <div id="invoice" className="flex-1 overflow-y-auto px-4 pt-3 pb-2">
          <h2 className="text-center font-bold text-sm">Sweet Shop</h2>
          <p className="text-center text-xs text-blue-300 mt-0.5 mb-3">Bill No: {billNo}</p>
          <hr className="border-blue-700 mb-3" />

          {cart.length === 0 && (
            <p className="text-center text-blue-300 text-xs mt-4 anim-fade">Cart is empty</p>
          )}

          <div className="space-y-1">
            {cart.map((i) => (
              <div key={i._id} className="cart-row flex items-center justify-between py-1.5 border-b border-blue-800">
                <span className="truncate flex-1 mr-2 text-sm">{i.name}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => dec(i._id)} className="qty-btn w-7 h-7 rounded-full bg-[#1e293b] hover:bg-blue-600 text-sm font-bold flex items-center justify-center">−</button>
                  <span className="w-4 text-center text-sm">{i.qty}</span>
                  <button onClick={() => inc(i._id)} className="qty-btn w-7 h-7 rounded-full bg-[#1e293b] hover:bg-blue-600 text-sm font-bold flex items-center justify-center">+</button>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-blue-700 mt-3 mb-2" />
          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="px-4 pb-6 pt-3 space-y-2 border-t border-blue-700">
          <button onClick={printBill} className="print-btn w-full bg-white text-blue-900 font-semibold py-2.5 rounded-xl text-sm">Print Bill</button>
          <button onClick={clearCart} className="clear-btn w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 rounded-xl text-sm">Clear Cart</button>
        </div>
      </div>

      {/* ══ DESKTOP — Right sidebar invoice ══ */}
      <div className="hidden lg:flex lg:w-72 xl:w-80 bg-[#1e293b] text-white flex-col h-full anim-slide-right">

        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
          <h2 className="text-center font-bold text-base">🧾 Sweet Shop</h2>
          <p className="text-center text-xs text-blue-300 mt-0.5 mb-3">Bill No: {billNo}</p>
          <hr className="border-blue-700 mb-3" />

          {cart.length === 0 && (
            <p className="text-center text-blue-300 text-xs mt-4 anim-fade">Cart is empty</p>
          )}

          <div className="space-y-1">
            {cart.map((i) => (
              <div key={i._id} className="cart-row flex items-center justify-between py-1.5 border-b border-blue-800">
                <span className="truncate flex-1 mr-2 text-xs">{i.name}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => dec(i._id)} className="qty-btn w-6 h-6 rounded-full bg-[#1e293b] hover:bg-blue-600 text-xs font-bold flex items-center justify-center">−</button>
                  <span className="w-4 text-center text-xs">{i.qty}</span>
                  <button onClick={() => inc(i._id)} className="qty-btn w-6 h-6 rounded-full bg-[#1e293b] hover:bg-blue-600 text-xs font-bold flex items-center justify-center">+</button>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-blue-700 mt-3 mb-2" />
          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span className="transition-all duration-300">₹{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="px-4 pb-5 pt-3 space-y-2 border-t border-blue-700">
          <button onClick={printBill} className="print-btn w-full bg-white text-blue-900 font-semibold py-2.5 rounded-xl text-sm">Print Bill</button>
          <button onClick={clearCart} className="clear-btn w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 rounded-xl text-sm">Clear Cart</button>
        </div>
      </div>
    </div>
  );
}

/////////////////////////////////////////////////////
// ORDERS
/////////////////////////////////////////////////////

function Orders({ system }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res  = await fetch(`${API}/orders?system=${system}`);
      const data = await res.json();
      setOrders(data || []);
    };
    load();
    const t = setInterval(load, 2000);
    return () => clearInterval(t);
  }, [system]);

  return (
    <div className="p-5 mt-16 lg:mt-0">
      <h1 className="text-xl font-bold mb-5 text-gray-800 anim-slide-left">Orders</h1>

      {orders.length === 0 && (
        <p className="text-gray-400 text-sm anim-fade">No orders yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.map((o, idx) => (
          <div
            key={o._id}
            className="order-card bg-white shadow rounded-2xl p-4"
            style={{ animationDelay: `${idx * 0.06}s` }}
          >
            <p className="text-xs text-gray-400 mb-2">{new Date(o.date).toLocaleString()}</p>
            <hr className="mb-2" />
            {o.items?.map((item, i) => (
              <div key={i} className="flex justify-between text-sm py-0.5">
                <span className="truncate mr-2 text-gray-700">{item.name}</span>
                <span className="shrink-0 text-gray-400">×{item.qty}</span>
              </div>
            ))}
            <div className="mt-3 flex justify-between font-bold text-sm border-t pt-2">
              <span>Total</span>
              <span>₹{o.total}</span>
            </div>
          </div>
          
        ))}
      </div>
    </div>
  );
}function Reports({ system }) {
  const [orders, setOrders] = useState([]);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API}/orders?system=${system}`);
      const data = await res.json();
      setOrders(data || []);
    };
    load();
  }, [system]);

  const filtered = orders.filter((o) => {
    const d = new Date(o.date);

    if (month && d.getMonth() + 1 !== Number(month)) return false;
    if (year && d.getFullYear() !== Number(year)) return false;

    return true;
  });

  const totalSales = filtered.reduce((s, o) => s + (o.total || 0), 0);

  return (
    <div className="p-5 mt-16 lg:mt-0">

      <h1 className="text-xl font-bold mb-5 text-gray-800">
        Reports
      </h1>

      {/* FILTERS */}
      <div className="flex gap-3 mb-5 flex-wrap">

        <select
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Month</option>
          {[...Array(12)].map((_, i) => (
            <option key={i} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => setYear(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Year</option>
          {[2023, 2024, 2025, 2026].map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Total Orders</h3>
          <p className="text-2xl font-bold">{filtered.length}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-gray-500 text-sm">Total Sales</h3>
          <p className="text-2xl font-bold">₹{totalSales}</p>
        </div>

      </div>

      {/* ORDER CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {filtered.map((o) => (
          <div key={o._id} className="bg-white p-4 rounded-xl shadow">

            <p className="text-xs text-gray-400 mb-2">
              {new Date(o.date).toLocaleString()}
            </p>

            <hr className="mb-2" />

            {o.items?.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{item.name}</span>
                <span>x{item.qty}</span>
              </div>
            ))}

            <div className="mt-3 flex justify-between font-bold border-t pt-2">
              <span>Total</span>
              <span>₹{o.total}</span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}