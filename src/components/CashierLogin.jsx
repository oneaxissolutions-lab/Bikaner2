import { useState } from "react";

export default function CashierLogin({ onLogin }) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const users = {
    system1: { password: "1234", name: "Counter 1" },
    system2: { password: "5678", name: "Counter 2" },
    system3: { password: "9012", name: "Counter 3" },
    system4: { password: "3456", name: "Counter 4" },
  };

  const handleLogin = () => {
    const key = id.toLowerCase();
    if (!users[key] || users[key].password !== password) {
      setErr("❌ Invalid ID or Password");
      return;
    }
    onLogin({ name: users[key].name, system: key });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative">
        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl blur opacity-30"></div>

        <div className="relative bg-slate-900 border border-slate-700 p-10 rounded-3xl shadow-2xl w-96">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🍬</div>
            <h1 className="text-3xl font-black text-white tracking-tight">Sweet POS</h1>
            <p className="text-slate-400 text-sm mt-1">Cashier Login</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-widest mb-1 block">System ID</label>
              <input
                type="text"
                placeholder="system1 / system2 / system3 / system4"
                value={id}
                onChange={(e) => { setId(e.target.value.toLowerCase()); setErr(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full p-3 rounded-xl bg-slate-800 text-white border border-slate-600 focus:border-amber-500 outline-none transition text-sm"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 uppercase tracking-widest mb-1 block">Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErr(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full p-3 rounded-xl bg-slate-800 text-white border border-slate-600 focus:border-amber-500 outline-none transition text-sm"
              />
            </div>

            {err && <p className="text-red-400 text-sm text-center">{err}</p>}

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white py-3 rounded-xl font-bold transition text-lg shadow-lg shadow-amber-500/20"
            >
              Login →
            </button>
          </div>

          <div className="mt-6 bg-slate-800 rounded-xl p-3 text-xs text-slate-500 space-y-1">
            <p className="text-slate-400 font-semibold mb-1">Demo Credentials:</p>
            <p>system1 : 1234 &nbsp;|&nbsp; system2 : 5678</p>
            <p>system3 : 9012 &nbsp;|&nbsp; system4 : 3456</p>
          </div>

          <p className="text-center text-slate-600 text-xs mt-4">
            Press <kbd className="bg-slate-700 px-1 rounded">Ctrl+Shift+A</kbd> for Admin
          </p>
        </div>
      </div>
    </div>
  );
}