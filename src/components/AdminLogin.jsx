import { useState } from "react";

function AdminLogin({ onClose, onSuccess }) {
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div className="fixed inset-0 flex items-center justify-center px-4 bg-gradient-to-br bg-[#1e293b] bg-[#1e293b] to-blue-950">

      <div className="w-full max-w-sm backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6">

        <h2 className="text-xl font-bold text-white text-center mb-5">
          Admin Login
        </h2>

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" &&
              (pass === "admin123"
                ? onSuccess()
                : alert("Wrong Password ❌"))
            }
            className="w-full px-4 py-2 rounded-lg bg-[#1e293b] text-white border border-white/30 outline-none"
          />

          <span
            onClick={() => setShow(!show)}
            className="absolute right-3 top-2 cursor-pointer text-sm text-gray-200"
          >
            {show ? "Hide" : "Show"}
          </span>
        </div>

        <button
          onClick={() =>
            pass === "admin123"
              ? onSuccess()
              : alert("Wrong Password ❌")
          }
          className="w-full mt-4 py-2 rounded-lg bg-white text-blue-900 font-semibold"
        >
          Login
        </button>

        <button
          onClick={onClose}
          className="w-full mt-2 text-gray-300 text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;