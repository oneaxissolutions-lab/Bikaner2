import { useState } from "react";
import logo from "../assets/logo.png";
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
    <div className="flex items-center justify-center min-h-screen px-4 sm:px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

      <div className="relative w-full max-w-sm sm:max-w-md">
        
        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl blur opacity-30"></div>

        {/* CARD */}
        <div className="relative bg-slate-900 border border-slate-700 p-6 sm:p-8 rounded-3xl shadow-2xl w-full animate-fadeIn">

          {/* HEADER */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">
              <img src={logo} alt="Bikaner Sweets" className="mx-auto w-16 h-16" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Bikaner Sweets
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Cashier Login
            </p>
          </div>

          {/* FORM */}
          <div className="space-y-4">

            <div>
              <label className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest mb-1 block">
                System ID
              </label>
              <input
                type="text"
                placeholder="system1 / system2 / system3 / system4"
                value={id}
                onChange={(e) => {
                  setId(e.target.value.toLowerCase());
                  setErr("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full p-2.5 sm:p-3 rounded-xl bg-slate-800 text-white border border-slate-600 focus:border-amber-500 outline-none transition text-sm sm:text-base focus:scale-[1.02]"
              />
            </div>

            <div>
              <label className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest mb-1 block">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErr("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full p-2.5 sm:p-3 rounded-xl bg-slate-800 text-white border border-slate-600 focus:border-amber-500 outline-none transition text-sm sm:text-base focus:scale-[1.02]"
              />
            </div>

            {/* ERROR */}
            {err && (
              <p className="text-red-400 text-xs sm:text-sm text-center animate-shake">
                {err}
              </p>
            )}

            {/* BUTTON */}
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white py-2.5 sm:py-3 rounded-xl font-bold transition text-base sm:text-lg shadow-lg shadow-amber-500/20 active:scale-95"
            >
              Login →
            </button>
          </div>

          {/* DEMO */}
          <div className="mt-5 sm:mt-6 bg-slate-800 rounded-xl p-3 text-[10px] sm:text-xs text-slate-500 space-y-1">
            <p className="text-slate-400 font-semibold mb-1">
              Demo Credentials:
            </p>
            <p>system1 : 1234 | system2 : 5678</p>
            <p>system3 : 9012 | system4 : 3456</p>
          </div>

          {/* FOOTER */}
          <p className="text-center text-slate-600 text-[10px] sm:text-xs mt-4">
            Press <kbd className="bg-slate-700 px-1 rounded">Ctrl+Shift+A</kbd> for Admin
          </p>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease;
        }

        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        .animate-shake {
          animation: shake 0.3s ease;
        }
      `}</style>
    </div>
  );
}