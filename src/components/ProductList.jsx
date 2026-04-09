function ProductGrid({ products, addToCart }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {products.map(p => (
        <div
          key={p.id}
          onClick={() => addToCart(p)}
          className="bg-white border rounded-2xl p-4 hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
        >
          <h3 className="font-semibold">{p.name}</h3>
          <p className="text-gray-500 mt-1">₹{p.price}</p>

          <button className="mt-3 w-full bg-black text-white py-1 rounded-lg">
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;