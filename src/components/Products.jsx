import { useEffect, useState } from "react";
import axios from "axios";

// 🔥 LIVE API
const API = "https://bikaner2.onrender.com";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [system, setSystem] = useState("all");

  // ✅ LOAD PRODUCTS
  const load = async () => {
    try {
      let url = `${API}/api/products`;

      if (system !== "all") {
        url += `?system=${system}`;
      }

      const res = await axios.get(url);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    load();
  }, [system]);

  // ✅ ADD PRODUCT (SYSTEM FIX)
  const add = async () => {
    if (!name || !price) return alert("Enter name & price");

    try {
      await axios.post(`${API}/api/products`, {
        name,
        price,
        system: system === "all" ? "system1" : system, // 🔥 FIX
        cat: "sweets",
      });

      setName("");
      setPrice("");
      load();
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ DELETE
  const del = async (id) => {
    await axios.delete(`${API}/api/products/${id}`);
    load();
  };

  return (
    <div className="p-4">

      <h1 className="text-xl font-bold mb-4">Products</h1>

      {/* FILTER */}
      <select
        value={system}
        onChange={(e) => setSystem(e.target.value)}
        className="mb-4 px-3 py-2 border rounded"
      >
        <option value="all">All Systems</option>
        <option value="system1">System 1</option>
        <option value="system2">System 2</option>
        <option value="admin">Admin</option>
      </select>

      {/* ADD FORM */}
      <div className="flex gap-2 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product Name"
          className="border p-2 rounded"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          type="number"
          className="border p-2 rounded"
        />
        <button
          onClick={add}
          className="bg-green-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* PRODUCTS LIST */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {products.length === 0 ? (
          <p>No Products</p>
        ) : (
          products.map((p) => (
            <div
              key={p._id}
              className="border p-3 rounded shadow bg-white"
            >
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm">₹{p.price}</p>
              <p className="text-xs text-gray-500">{p.system}</p>

              <button
                onClick={() => del(p._id)}
                className="mt-2 bg-red-500 text-white px-2 py-1 rounded text-sm"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Products;