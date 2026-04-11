import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Boxes,
  ClipboardList,
  BarChart,
  Users,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";
import logo from "../assets/logo.png";

function Sidebar({ active, setActive }) {
  const [open, setOpen] = useState(false);

  const menu = [
    { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "products", label: "Products", icon: <Package size={18} /> },
    { name: "inventory", label: "Inventory", icon: <Boxes size={18} /> },
    { name: "orders", label: "Orders", icon: <ClipboardList size={18} /> },
    { name: "reports", label: "Reports", icon: <BarChart size={18} /> },
    { name: "staff", label: "Staff", icon: <Users size={18} /> },
    { name: "settings", label: "Settings", icon: <Settings size={18} /> },
  ];
  const handleLogout = () => {
  localStorage.removeItem("token"); // agar login use kar rahe ho
  localStorage.removeItem("user");

  window.location.href = "/"; // login page ya home pe redirect
};

  return (
    <>
      {/* MOBILE HEADER */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between bg-[#1e293b] text-white px-4 py-3">
        <img src={logo} alt="Bikaner Logo" className="w-7" />
        <button onClick={() => setOpen(!open)}>
          <Menu size={22} />
        </button>
      </div>

      {/* MOBILE TOP SPACER */}
      <div className="md:hidden h-[52px]" />

      {/* SIDEBAR */}
      <div
        className={`fixed md:static top-0 left-0 h-full z-50 bg-[#1e293b] text-white 
        transition-all duration-300 ${open ? "w-56" : "w-0 md:w-52"} 
        overflow-hidden flex flex-col p-2`}
      >
        <div className=" w-20 h-14 ml-6 mb-6 px-2 hidden md:block">
          <img src={logo} alt="Bikaner Logo" className="w-32" />
        </div>

        <div className="flex flex-col gap-2">
          {menu.map((item) => {
            const isActive = active === item.name;

            return (
              <div key={item.name} className="relative">

                {isActive && (
                  <div className="absolute left-0 top-0 h-full w-[120%] bg-white rounded-l-full"></div>
                )}

                <button
                  onClick={() => {
                    setActive(item.name);
                    setOpen(false);
                  }}
                  className={`relative flex items-center gap-3 px-3 py-2 text-sm w-full transition
                  ${isActive
                      ? "text-black scale-[1.03]"
                      : "text-gray-300 hover:bg-gray-700 rounded-lg hover:scale-[1.03]"}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-auto">
          <button
  onClick={handleLogout}
  className="flex items-center gap-3 px-3 py-2 text-sm w-full text-red-400 hover:bg-gray-700 rounded-lg"
>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 md:hidden z-40"
        />
      )}
    </>
  );
}

export default Sidebar;