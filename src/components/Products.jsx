import { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [system, setSystem] = useState("all");

  // ✅ LOAD PRODUCTS
  const load = async () => {
    try {
      let url = "http://localhost:5000/api/products";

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

  // ✅ ADD PRODUCT
  const add = async () => {
    if (!name || !price) return;

    await axios.post("http://localhost:5000/api/products", {
      name,
      price,
      system: "system1", // 🔥 change if needed
      cat: "sweets"
    });

    setName("");
    setPrice("");
    load();
  };

  // ✅ DELETE
  const del = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    load();
  };

  return (
    <div>
      {/* FILTER */}
      <select
        value={system}
        onChange={(e) => setSystem(e.target.value)}
      >
        <option value="all">All Systems</option>
        <option value="system1">System 1</option>
        <option value="system2">System 2</option>
        <option value="admin">Admin</option>
      </select>

      {/* ADD FORM */}
      <div style={{ marginTop: 20 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
        />
        <button onClick={add}>Add</button>
      </div>

      {/* PRODUCTS LIST */}
      <div style={{ marginTop: 20 }}>
        {products.length === 0 ? (
          <p>No Products</p>
        ) : (
          products.map((p) => (
            <div key={p._id}>
              {p.name} - ₹{p.price}
              <button onClick={() => del(p._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Products;