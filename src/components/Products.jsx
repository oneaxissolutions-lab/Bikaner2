import React, { useEffect, useState } from "react";

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

function Products({ system }) {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // ✅ FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      let url = `${API}/api/products`;

      if (system !== "all") {
        url += `?system=${system}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setProducts(data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [system]);

  // ✅ ADD PRODUCT
  const addProduct = async () => {
    if (!name || !price) {
      alert("Enter name & price");
      return;
    }

    await fetch(`${API}/api/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price: Number(price),
        system: system === "all" ? "system1" : system,
      }),
    });

    setName("");
    setPrice("");
    fetchProducts();
  };

  // ✅ DELETE PRODUCT
  const deleteProduct = async (id) => {
    await fetch(`${API}/api/products/${id}`, {
      method: "DELETE",
    });
    fetchProducts();
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Products</h1>

      {/* ADD FORM */}
      <div className="flex gap-2 mb-4">
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={addProduct}
          className="bg-green-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {/* LIST */}
      {products.length === 0 ? (
        <p>No Products</p>
      ) : (
        products.map((p) => (
          <div
            key={p._id}
            className="bg-white p-3 mb-2 rounded shadow flex justify-between"
          >
            <div>
              <p className="font-semibold">{p.name}</p>
              <p>₹{p.price}</p>
              <p className="text-xs text-gray-400">{p.system}</p>
            </div>

            <button
              onClick={() => deleteProduct(p._id)}
              className="bg-red-500 text-white px-3 rounded"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Products;