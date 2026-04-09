import { useState } from "react";

function Login({ setUser }) {
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (!role) return alert("Select system");

    localStorage.setItem("user", role);
    setUser(role);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="bg-white p-6 rounded-xl shadow w-80">

        <h2 className="text-lg font-bold mb-4 text-center">
          Select Counter
        </h2>

        <select
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="">Select</option>
          <option value="system-1">Counter 1</option>
          <option value="system-2">Counter 2</option>
          <option value="system-3">Counter 3</option>
          <option value="system-4">Counter 4</option>
        </select>

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Start Billing
        </button>

      </div>
    </div>
  );
}

export default Login;