import { useEffect, useState, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const toDay = (iso) =>
  new Date(iso).toDateString() === new Date().toDateString();

const BAR_COLORS = ["#378ADD", "#1D9E75", "#D85A30", "#D4537E"];

/* ─── Animation styles ─── */
const DASH_STYLES = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeSlideLeft {
    from { opacity: 0; transform: translateX(-20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px) scale(0.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes ringDraw {
    from { stroke-dashoffset: 283; }
  }
  @keyframes barGrow {
    from { transform: scaleY(0); transform-origin: bottom; }
    to   { transform: scaleY(1); transform-origin: bottom; }
  }
  @keyframes progressFill {
    from { width: 0%; }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 0 0 0 rgba(24,95,165,0.2); }
    50%       { box-shadow: 0 0 0 8px rgba(24,95,165,0); }
  }
  @keyframes shimmerLoad {
    0%   { background-position: -200% 0; }
    100% { background-position:  200% 0; }
  }

  .dash-card {
    animation: fadeSlideUp 0.5s ease both;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .dash-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 28px rgba(0,0,0,0.1);
  }

  .stat-value {
    animation: countUp 0.5s cubic-bezier(.34,1.56,.64,1) both;
  }

  .ring-circle {
    animation: ringDraw 1.2s cubic-bezier(0.4,0,0.2,1) both;
  }

  .progress-bar {
    animation: progressFill 0.8s cubic-bezier(0.4,0,0.2,1) both;
  }

  .stat-row {
    animation: fadeSlideLeft 0.4s ease both;
    transition: background 0.15s;
    border-radius: 8px;
    padding: 4px 6px;
    margin: 0 -6px;
  }
  .stat-row:hover {
    background: rgba(24,95,165,0.05);
  }

  .dash-title {
    animation: fadeSlideLeft 0.4s ease both;
  }

  .skeleton {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmerLoad 1.2s infinite;
    border-radius: 8px;
  }
`;

/* ─── Animated counter hook ─── */
function useCountUp(target, duration = 800) {
  const [val, setVal] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (target === 0) { setVal(0); return; }
    const start = performance.now();
    const from = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(from + (target - from) * eased);
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return val;
}

export default function CashierDashboard({ system }) {
  const [orders, setOrders]   = useState([]);
  const [loaded, setLoaded]   = useState(false);

  useEffect(() => {
    if (document.getElementById("dash-anim-styles")) return;
    const tag = document.createElement("style");
    tag.id = "dash-anim-styles";
    tag.textContent = DASH_STYLES;
    document.head.appendChild(tag);
  }, []);

  useEffect(() => {
   fetch(`${API}/orders?system=${system}`)
      .then((r) => r.json())
      .then((data) => {
        const formatted = (data || []).map((o) => ({
          time: o.createdAt,
          total: o.total,
          items: (o.cart || []).map((i) => ({ name: i.name, qty: i.qty })),
        }));
        setOrders(formatted.reverse());
        setLoaded(true);
      });
  }, []);

  const todayOrders = orders.filter((o) => toDay(o.time));
  const totalRev    = orders.reduce((s, o) => s + o.total, 0);
  const todayRev    = todayOrders.reduce((s, o) => s + o.total, 0);
  const avgOrder    = orders.length ? Math.round(totalRev / orders.length) : 0;
  const pct         = totalRev === 0 ? 0 : Math.min((todayRev / totalRev) * 100, 100);

  /* animated values */
  const animTotalOrders  = useCountUp(orders.length);
  const animTodayOrders  = useCountUp(todayOrders.length);
  const animTotalRev     = useCountUp(totalRev);
  const animTodayRev     = useCountUp(todayRev);
  const animAvg          = useCountUp(avgOrder);
  const animPct          = useCountUp(pct, 1200);

  /* top items */
  const freq = {};
  orders.forEach((o) => o.items.forEach((it) => {
    freq[it.name] = (freq[it.name] || 0) + it.qty;
  }));
  let topItems = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 4);
  while (topItems.length < 4) topItems.push(["Item", 0]);

  /* chart */
  const hours     = Array.from({ length: 12 }, (_, i) => `${8 + i}`);
  const chartData = Array(12).fill(0);
  todayOrders.forEach((o) => {
    const h   = new Date(o.time).getHours();
    const idx = Math.min(Math.max(h - 8, 0), 11);
    chartData[idx] += o.total;
  });

  /* ring */
  const r      = 45;
  const circ   = 2 * Math.PI * r;
  const offset = circ - (animPct / 100) * circ;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">

      <h1 className="dash-title text-lg sm:text-xl font-bold mb-4 sm:mb-5 text-gray-800"
          style={{ animationDelay: "0s" }}>
        Sales Dashboard
      </h1>

      {/* ── TOP CARDS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-5">
        {[
          { title: "Total orders",    val: Math.round(animTotalOrders),          raw: false, delay: "0.05s" },
          { title: "Total revenue",   val: Math.round(animTotalRev),             raw: true,  delay: "0.1s"  },
          { title: "Today's orders",  val: Math.round(animTodayOrders),          raw: false, delay: "0.15s" },
          { title: "Today's revenue", val: Math.round(animTodayRev),             raw: true,  delay: "0.2s"  },
        ].map(({ title, val, raw, delay }) => (
          <div key={title} className="dash-card bg-white rounded-2xl p-3 sm:p-4 shadow-sm"
               style={{ animationDelay: delay }}>
            <p className="text-xs text-gray-400 mb-1">{title}</p>
            <p className="stat-value text-lg sm:text-xl font-bold text-gray-800 truncate"
               style={{ animationDelay: delay }}>
              {raw ? inr(val) : val}
            </p>
          </div>
        ))}
      </div>

      {/* ── MAIN GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        {/* TODAY SHARE */}
        <div className="dash-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm"
             style={{ animationDelay: "0.25s" }}>
          <h3 className="font-semibold text-sm text-gray-700 mb-2">Today's share</h3>

          <div className="flex justify-center my-3">
            <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="70" cy="70" r={r} stroke="#eee" strokeWidth="12" fill="none" />
              <circle
                className="ring-circle"
                cx="70" cy="70" r={r}
                stroke="#185FA5" strokeWidth="12" fill="none"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </svg>
          </div>

          <p className="text-center text-2xl font-bold -mt-20 mb-16 text-gray-800">
            {Math.round(animPct)}%
          </p>

          <div className="flex justify-around mt-2">
            <div className="text-center">
              <p className="text-xs text-gray-400">Today</p>
              <p className="font-bold text-sm text-gray-800">{inr(Math.round(animTodayRev))}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400">Total</p>
              <p className="font-bold text-sm text-gray-800">{inr(Math.round(animTotalRev))}</p>
            </div>
          </div>
        </div>

        {/* TOP ITEMS + CHART */}
        <div className="dash-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm md:col-span-2 lg:col-span-1"
             style={{ animationDelay: "0.3s" }}>
          <h3 className="font-semibold text-sm text-gray-700 mb-3">Top selling items</h3>

          {topItems.map(([name, qty], i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="truncate text-gray-700">{name}</span>
                <span className="text-gray-400 shrink-0 ml-2">×{qty}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="progress-bar h-full rounded-full"
                  style={{
                    width: `${qty === 0 ? 10 : (qty / topItems[0][1]) * 100}%`,
                    background: BAR_COLORS[i],
                    animationDelay: `${0.4 + i * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}

          <div className="h-44 mt-4">
            <Bar
              data={{
                labels: hours,
                datasets: [{ data: chartData, backgroundColor: "#378ADD", borderRadius: 4 }],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                  duration: 900,
                  easing: "easeOutQuart",
                },
                plugins: { legend: { display: false } },
                scales: {
                  x: { ticks: { font: { size: 10 } } },
                  y: { ticks: { font: { size: 10 } } },
                },
              }}
            />
          </div>
        </div>

        {/* QUICK STATS */}
        <div className="dash-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm"
             style={{ animationDelay: "0.35s" }}>
          <h3 className="font-semibold text-sm text-gray-700 mb-3">Quick stats</h3>
          <div className="flex flex-col gap-1">
            {[
              { label: "Today's orders",  value: Math.round(animTodayOrders), raw: false, delay: "0.4s"  },
              { label: "Today's revenue", value: Math.round(animTodayRev),    raw: true,  delay: "0.45s" },
              { label: "Avg order value", value: Math.round(animAvg),         raw: true,  delay: "0.5s"  },
              { label: "Total items",     value: Math.round(animTotalOrders), raw: false, delay: "0.55s" },
            ].map(({ label, value, raw, delay }) => (
              <div
                key={label}
                className="stat-row flex justify-between items-center text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0"
                style={{ animationDelay: delay }}
              >
                <span className="text-gray-500">{label}</span>
                <span className="font-bold text-gray-800">{raw ? inr(value) : value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}