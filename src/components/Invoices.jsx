import { useEffect, useState } from "react";
import axios from "axios";

function Invoices() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await axios.get("http://localhost:5000/api/invoices");
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const del = async (id) => {
    await axios.delete(`http://localhost:5000/api/invoices/${id}`);
    load();
  };

  return (
    <div>
      {data.map((b) => (
        <div key={b._id}>
          ₹{b.total} - {b.user}
          <button onClick={() => del(b._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Invoices;