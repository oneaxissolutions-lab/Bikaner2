import { useEffect, useState } from "react";
import axios from "axios";

// 🔥 LIVE API
const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

function Invoices() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await axios.get(`${API}/orders`);
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const del = async (id) => {
    await axios.delete(`${API}/orders/${id}`);
    load();
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Invoices</h1>

      {data.length === 0 && <p>No Invoices</p>}

      {data.map((b) => (
        <div key={b._id} className="border p-3 mb-3 rounded shadow">
          <p><b>System:</b> {b.system}</p>
          <p><b>Date:</b> {new Date(b.date).toLocaleString()}</p>

          {b.items.map((i, idx) => (
            <p key={idx}>
              {i.name} x {i.qty} = ₹{i.price * i.qty}
            </p>
          ))}

          <h3 className="font-bold">Total: ₹{b.total}</h3>

          <button
            onClick={() => del(b._id)}
            className="bg-red-500 text-white px-2 py-1 rounded mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Invoices;