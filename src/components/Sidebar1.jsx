import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";

function Sidebar1({ active, setActive, menu, onLogout }) {

  const [isOpen, setIsOpen] = useState(false);

  // ✅ ONLY CHANGE: Reports add kiya
  const defaultMenu = [
    { name: "dashboard", label: "Dashboard" },
    { name: "billing", label: "Billing" },
    { name: "orders", label: "Orders" },
    { name: "reports", label: "Reports" }, // ✅ ADD THIS
  ];

  const finalMenu = Array.isArray(menu) ? menu : defaultMenu;

  const handleNav = (name) => {
    setActive(name);
    setIsOpen(false);
  };

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#1e293b] text-white flex items-center justify-between px-4 py-3 shadow">
        <img src={logo} alt="Bikaner Logo" className="w-7" />
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-screen z-50 bg-[#1e293b] text-white flex flex-col p-2 overflow-hidden
          transition-transform duration-300
          w-52
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:flex
        `}
      >

        {/* LOGO */}
        <div className=" w-20 h-14 ml-6 font-bold mb-6 px-2 pt-2 md:pt-0">
          <img src={logo} alt="Bikaner Logo" className="w-32" />
        </div>

        {/* MENU */}
        <div className="flex flex-col gap-2">
          {finalMenu.map((item) => {
            const isActive = active === item.name;

            return (
              <div key={item.name} className="relative">

                {isActive && (
                  <div className="absolute left-0 top-0 h-full w-[120%] bg-white rounded-l-full"></div>
                )}

                <button
                  onClick={() => handleNav(item.name)}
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
    </>
  );
}

export default Sidebar1;