import { useState } from "react";

function AdminLogin({ onClose, onSuccess }) {
  const [pass, setPass] = useState("");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-80">
        <h2 className="mb-4">Admin Login</h2>

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-2"
          onChange={(e) => setPass(e.target.value)}
        />

        <button
          onClick={() => (pass === "admin123" ? onSuccess() : alert("Wrong"))}
          className="w-full bg-red-600 text-white py-2"
        >
          Login
        </button>

        <button onClick={onClose} className="w-full mt-2">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;