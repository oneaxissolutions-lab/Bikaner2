import {
  LayoutDashboard,
  Package,
  Layers,
  Boxes,
  ClipboardList,
  Truck,
  BarChart,
  Wallet,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar({ active, setActive }) {
  const menu = [
    { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "products", label: "Products", icon: <Package size={18} /> },
    { name: "categories", label: "Categories", icon: <Layers size={18} /> },
    { name: "inventory", label: "Inventory", icon: <Boxes size={18} /> },
    { name: "orders", label: "Orders", icon: <ClipboardList size={18} /> },
    { name: "suppliers", label: "Suppliers", icon: <Truck size={18} /> },
    { name: "reports", label: "Reports", icon: <BarChart size={18} /> },
    { name: "expenses", label: "Expenses", icon: <Wallet size={18} /> },
    { name: "staff", label: "Staff", icon: <Users size={18} /> },
    { name: "settings", label: "Settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-52 h-screen bg-[#1e293b] text-white flex flex-col p-2 overflow-hidden">

      {/* LOGO */}
      <div className="text-xl font-bold mb-6 px-2">
        🍬 Bikaner
      </div>

      {/* MENU */}
      <div className="flex flex-col gap-2">

        {menu.map((item) => {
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
                className={`relative flex items-center gap-3 px-3 py-2 text-sm w-full transition-all duration-300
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

      {/* LOGOUT (BOTTOM) */}
      <div className="mt-auto">

        <div className="relative">

          {active === "logout" && (
            <div className="absolute left-0 top-0 h-full w-[120%] bg-white rounded-l-full"></div>
          )}

          <button
            onClick={() => setActive("logout")}
            className={`relative flex items-center gap-3 px-3 py-2 text-sm w-full transition-all duration-300
            ${
              active === "logout"
                ? "text-black"
                : "text-red-400 hover:bg-gray-700 rounded-lg"
            }`}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Sidebar;