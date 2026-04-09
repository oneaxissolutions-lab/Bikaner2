import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

/* ─── helpers ─── */
const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
const toDay = (iso) => new Date(iso).toDateString() === new Date().toDateString();
const fmtTime = (iso) => {
  const d = new Date(iso);
  return toDay(iso)
    ? d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};

/* ─── demo data ─── */
const DEMO_ORDERS = [
  { time: new Date().toISOString(), total: 480, items: [{ name: "Paneer Tikka", qty: 2 }, { name: "Naan", qty: 4 }] },
  { time: new Date(Date.now() - 15 * 60000).toISOString(), total: 310, items: [{ name: "Dal Makhani", qty: 1 }, { name: "Rice", qty: 2 }] },
  { time: new Date(Date.now() - 45 * 60000).toISOString(), total: 620, items: [{ name: "Butter Chicken", qty: 2 }, { name: "Lassi", qty: 2 }] },
  { time: new Date(Date.now() - 2 * 3600000).toISOString(), total: 190, items: [{ name: "Samosa", qty: 4 }] },
  { time: new Date(Date.now() - 86400000).toISOString(), total: 750, items: [{ name: "Biryani", qty: 3 }] },
  { time: new Date(Date.now() - 2 * 86400000).toISOString(), total: 430, items: [{ name: "Chole Bhature", qty: 2 }] },
];

/* ─── color tokens ─── */
const CARD_ACCENT = {
  blue:   { top: "#185FA5", iconBg: "#E6F1FB", stroke: "#185FA5", sub: "#185FA5" },
  green:  { top: "#3B6D11", iconBg: "#EAF3DE", stroke: "#3B6D11", sub: "#3B6D11" },
  purple: { top: "#534AB7", iconBg: "#EEEDFE", stroke: "#534AB7", sub: "#534AB7" },
  pink:   { top: "#993556", iconBg: "#FBEAF0", stroke: "#993556", sub: "#993556" },
};
const BAR_COLORS = ["#378ADD", "#1D9E75", "#D85A30", "#D4537E"];

/* ─── Live badge ─── */
function LiveBadge() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: 11, background: "#EAF3DE", color: "#3B6D11",
      padding: "4px 14px", borderRadius: 20 }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%", background: "#639922",
        animation: "pulse 2s infinite",
      }} />
      Live
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
    </div>
  );
}

/* ─── Stat card ─── */
function StatCard({ title, value, sub, color, iconPath }) {
  const s = CARD_ACCENT[color];
  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: 14,
      padding: 18,
      borderTop: `3px solid ${s.top}`,
      position: "relative",
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 8,
        background: s.iconBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 12,
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke={s.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {iconPath}
        </svg>
      </div>
      <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 4,
        textTransform: "uppercase", letterSpacing: "0.5px" }}>
        {title}
      </div>
      <div style={{ fontSize: 24, fontWeight: 500, color: "var(--color-text-primary)",
        letterSpacing: "-0.5px" }}>
        {value}
      </div>
      <div style={{ fontSize: 11, marginTop: 6, color: s.sub, display: "flex",
        alignItems: "center", gap: 4 }}>
        ↑ {sub}
      </div>
    </div>
  );
}

/* ─── Ring ─── */
function Ring({ pct, todayRev, totalRev }) {
  const r = 44;
  const circ = Math.PI * 2 * r;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "100%", gap: 12 }}>
      <div style={{ position: "relative", width: 120, height: 120 }}>
        <svg width="120" height="120" viewBox="0 0 120 120"
          style={{ transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r={r}
            stroke="var(--color-border-tertiary)" strokeWidth="10" fill="none" />
          <circle cx="60" cy="60" r={r}
            stroke="#185FA5" strokeWidth="10" fill="none"
            strokeDasharray={circ}
            strokeDashoffset={circ - (circ * pct) / 100}
            strokeLinecap="round" />
        </svg>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, fontWeight: 500, color: "var(--color-text-primary)",
        }}>
          {Math.round(pct)}%
        </div>
      </div>
      <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
        of total revenue
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)" }}>
            {inr(todayRev)}
          </div>
          <div style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginTop: 2 }}>today</div>
        </div>
        <div style={{ width: 1, height: 28, background: "var(--color-border-tertiary)" }} />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)" }}>
            {inr(totalRev)}
          </div>
          <div style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginTop: 2 }}>total</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Top items bar ─── */
function TopItems({ orders }) {
  const freq = {};
  orders.forEach((o) =>
    o.items.forEach((it) => { freq[it.name] = (freq[it.name] || 0) + (it.qty || 1); })
  );
  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const max = sorted[0]?.[1] || 1;

  if (!sorted.length)
    return <p style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>No item data yet</p>;

  return (
    <div>
      {sorted.map(([name, qty], i) => (
        <div key={name} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between",
            fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 5 }}>
            <span>{name}</span>
            <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>×{qty}</span>
          </div>
          <div style={{ height: 6, background: "var(--color-background-secondary)",
            borderRadius: 4, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 4,
              width: `${Math.round((qty / max) * 100)}%`,
              background: BAR_COLORS[i],
              transition: "width 0.6s ease",
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Hourly chart ─── */
function HourlyChart({ orders }) {
  const hours = Array.from({ length: 12 }, (_, i) => {
    const h = 8 + i;
    return h < 12 ? `${h}am` : h === 12 ? "12pm" : `${h - 12}pm`;
  });
  const data = Array(12).fill(0);
  orders.forEach((o) => {
    const h = new Date(o.time).getHours();
    const idx = Math.min(Math.max(h - 8, 0), 11);
    data[idx] += o.total;
  });

  return (
    <div style={{ position: "relative", height: 200, marginTop: 16 }}>
      <Bar
        data={{
          labels: hours,
          datasets: [{
            label: "Revenue",
            data,
            backgroundColor: "#378ADD",
            borderRadius: 4,
            borderSkipped: false,
          }],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => inr(ctx.parsed.y) } },
          },
          scales: {
            x: {
              grid: { display: false },
              border: { display: false },
              ticks: { font: { size: 10 }, color: "#888780", autoSkip: false, maxRotation: 0 },
            },
            y: {
              grid: { color: "rgba(136,135,128,0.12)" },
              border: { display: false, dash: [4, 4] },
              ticks: {
                font: { size: 10 }, color: "#888780",
                callback: (v) => v >= 1000 ? "₹" + (v / 1000).toFixed(0) + "k" : "₹" + v,
              },
            },
          },
        }}
      />
    </div>
  );
}

/* ─── Panel ─── */
function Panel({ title, children, style = {} }) {
  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: 14, padding: 20, ...style,
    }}>
      {title && (
        <div style={{
          fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)",
          marginBottom: 16, paddingBottom: 12,
          borderBottom: "0.5px solid var(--color-border-tertiary)",
        }}>
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

/* ─── Stat row ─── */
function StatRow({ label, value }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "9px 0", borderBottom: "0.5px solid var(--color-border-tertiary)",
      fontSize: 13,
    }}>
      <span style={{ color: "var(--color-text-secondary)" }}>{label}</span>
      <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{value}</span>
    </div>
  );
}

/* ─── Order row ─── */
function OrderRow({ order, index }) {
  const tod = toDay(order.time);
  const itemStr = order.items.map((it) => `${it.name} ×${it.qty}`).join(", ");
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "38px 1fr auto",
      alignItems: "center", gap: 14,
      padding: "11px 0",
      borderBottom: "0.5px solid var(--color-border-tertiary)",
    }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8,
        background: "var(--color-background-secondary)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, fontWeight: 500, color: "var(--color-text-secondary)",
      }}>
        #{String(index).padStart(2, "0")}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 3 }}>
          {itemStr.length > 44 ? itemStr.substring(0, 44) + "…" : itemStr}
        </div>
        <div style={{ fontSize: 11, color: "var(--color-text-tertiary)",
          display: "flex", alignItems: "center", gap: 8 }}>
          {fmtTime(order.time)}
          <span style={{
            fontSize: 10, padding: "2px 8px", borderRadius: 20,
            background: tod ? "#EAF3DE" : "#FAEEDA",
            color: tod ? "#3B6D11" : "#633806",
          }}>
            {tod ? "today" : "earlier"}
          </span>
        </div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>
        {inr(order.total)}
      </div>
    </div>
  );
}

/* ─── Main dashboard ─── */
export default function CashierDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const raw = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(raw.length ? [...raw].reverse() : DEMO_ORDERS);
  }, []);

  const todayOrders = orders.filter((o) => toDay(o.time));
  const totalRev    = orders.reduce((s, o) => s + o.total, 0);
  const todayRev    = todayOrders.reduce((s, o) => s + o.total, 0);
  const totalItems  = orders.reduce((s, o) => s + o.items.length, 0);
  const avgOrder    = orders.length ? Math.round(totalRev / orders.length) : 0;
  const pct         = totalRev === 0 ? 0 : Math.min((todayRev / totalRev) * 100, 100);

  const recent = [...orders]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 6);

  return (
    <div style={{ padding: 24, background: "var(--color-background-tertiary)", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 500, color: "var(--color-text-primary)",
          letterSpacing: "-0.3px" }}>
          Sales dashboard
        </h1>
        <LiveBadge />
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))",
        gap: 14, marginBottom: 20 }}>
        <StatCard title="Total orders" value={orders.length} sub="all time" color="blue"
          iconPath={<><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></>} />
        <StatCard title="Total revenue" value={inr(totalRev)} sub="cumulative" color="green"
          iconPath={<><line x1="12" y1="1" x2="12" y2="23"/>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>} />
        <StatCard title="Today's orders" value={todayOrders.length} sub="since midnight" color="purple"
          iconPath={<><circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/></>} />
        <StatCard title="Today's revenue" value={inr(todayRev)} sub="today only" color="pink"
          iconPath={<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
            <polyline points="17 6 23 6 23 12"/></>} />
      </div>

      {/* Middle section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.7fr 1fr",
        gap: 14, marginBottom: 20 }}>

        <Panel title="Today's share">
          <Ring pct={pct} todayRev={todayRev} totalRev={totalRev} />
        </Panel>

        <Panel title="Top selling items">
          <TopItems orders={orders} />
          <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: 4, marginTop: 4 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)",
              margin: "10px 0 6px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Hourly revenue (today)
            </div>
            <HourlyChart orders={todayOrders} />
          </div>
        </Panel>

        <Panel title="Quick stats">
          <StatRow label="Today's orders" value={todayOrders.length} />
          <StatRow label="Today's revenue" value={inr(todayRev)} />
          <StatRow label="Avg order value" value={inr(avgOrder)} />
          <StatRow label="Total line items" value={totalItems} />
          <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", padding: "9px 0", fontSize: 13 }}>
            <span style={{ color: "var(--color-text-secondary)" }}>All-time orders</span>
            <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{orders.length}</span>
          </div>
        </Panel>
      </div>

      {/* Recent orders */}
      <Panel>
        <div style={{ display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
            Recent orders
          </div>
          <LiveBadge />
        </div>

        {recent.length === 0 ? (
          <p style={{ textAlign: "center", padding: "28px 0",
            fontSize: 13, color: "var(--color-text-tertiary)" }}>
            No orders yet. Start billing to see data here.
          </p>
        ) : (
          recent.map((o, i) => (
            <OrderRow key={i} order={o} index={recent.length - i} />
          ))
        )}
      </Panel>

    </div>
  );
}