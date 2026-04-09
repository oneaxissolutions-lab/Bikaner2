import { LogOut } from "lucide-react";

function CashierSidebar({ active, setActive, menu, onLogout }) {

  // ✅ DEFAULT MENU (error fix)
  const defaultMenu = [
    { name: "dashboard", label: "Dashboard" },
    { name: "billing", label: "Billing" },
    { name: "orders", label: "Orders" },
  ];

  const finalMenu = Array.isArray(menu) ? menu : defaultMenu;

  return (
    <div className="w-52 h-screen bg-[#1e293b] text-white flex flex-col p-2 overflow-hidden">

      {/* LOGO */}
      <div className="text-xl font-bold mb-6 px-2">
        🍬 POS
      </div>

      {/* MENU */}
      <div className="flex flex-col gap-2">

        {finalMenu.map((item) => {
          const isActive = active === item.name;

          return (
            <div key={item.name} className="relative">

              {/* ACTIVE BG */}
              {isActive && (
                <div className="absolute left-0 top-0 h-full w-[120%] bg-white rounded-l-full"></div>
              )}

              {/* BUTTON */}
              <button
                onClick={() => setActive(item.name)}
                className={`relative flex items-center gap-3 px-3 py-2 text-sm w-full transition-all
                ${
                  isActive
                    ? "text-black"
                    : "text-gray-300 hover:bg-gray-700 rounded-lg"
                }`}
              >
                {item.icon}
                {item.label}
              </button>

            </div>
          );
        })}

      </div>

      {/* LOGOUT */}
      <div className="mt-auto">
        <button
          onClick={onLogout || (() => window.location.reload())}
          className="flex items-center gap-3 px-3 py-2 text-sm w-full text-red-400 hover:bg-gray-700 rounded-lg"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </div>
  );
}

export default CashierSidebar;