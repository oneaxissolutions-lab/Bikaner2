import { useEffect, useState } from "react";
import Cashier from "./components/Cashier";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import CashierLogin from "./components/CashierLogin";

function App() {
  const [cashier, setCashier] = useState(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  //////////////////////////////////////
  // SHORTCUT
  //////////////////////////////////////
  useEffect(() => {
    let typed = "";

    const handleKey = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        setShowAdminLogin(true);
      }

      typed += e.key.toLowerCase();

      if (typed.includes("admin")) {
        setShowAdminLogin(true);
        typed = "";
      }

      setTimeout(() => (typed = ""), 2000);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  //////////////////////////////////////
  // ADMIN PANEL (FULL PAGE)
  //////////////////////////////////////
  if (isAdmin) {
    return (
      <AdminPanel
        onExit={() => {
          setIsAdmin(false);
          setCashier(null);
        }}
      />
    );
  }

  //////////////////////////////////////
  // ADMIN LOGIN (FULL PAGE FIX ✅)
  //////////////////////////////////////
  if (showAdminLogin) {
    return (
      <AdminLogin
        onClose={() => setShowAdminLogin(false)}
        onSuccess={() => {
          setIsAdmin(true);
          setShowAdminLogin(false);
        }}
      />
    );
  }

  //////////////////////////////////////
  // CASHIER FLOW
  //////////////////////////////////////
  if (!cashier) {
    return <CashierLogin onLogin={setCashier} />;
  }

  return (
    <Cashier
      system={cashier.system}
      cashier={cashier}
      onLogout={() => setCashier(null)}
    />
  );
}

export default App;