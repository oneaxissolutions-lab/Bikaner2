import { useState } from "react";
import Dashboard from "./Dashboard";

const AdminLayout = () => {
  const [active, setActive] = useState("dashboard");

  const menu = [
    "Dashboard",
    "Products",
    "Categories",
    "Inventory",
    "Orders",
    "Suppliers",
    "Reports",
    "Expenses",
    "Staff",
    "Settings",
  ];

  return (
    <div className="flex h-screen bg-[#f5f7fb]">

      {/* SIDEBAR */}
      <div className="w-48 bg-blue-900 text-white flex flex-col">

        {/* LOGO */}
        <div className="p-4 text-lg font-bold border-b border-blue-700">
          Sweet Admin
        </div>

        {/* MENU */}
        <div className="flex-1 p-2">
          {menu.map((item, i) => (
            <div
              key={i}
              onClick={() => setActive(item.toLowerCase())}
              className={`px-3 py-2 mb-2 rounded-lg cursor-pointer transition-all duration-200
                ${
                  active === item.toLowerCase()
                    ? "bg-white text-blue-900 font-semibold"
                    : "hover:bg-blue-700"
                }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* EXIT ADMIN */}
        <div className="p-3 border-t border-blue-700">
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-red-500 py-2 rounded-lg text-sm"
          >
            Exit Admin
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 overflow-y-auto p-6">

        {active === "dashboard" && <Dashboard />}

        {active !== "dashboard" && (
          <div className="bg-white p-6 rounded-xl shadow text-lg font-semibold">
            {active.toUpperCase()} PAGE 🚀 (Coming Soon)
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminLayout;