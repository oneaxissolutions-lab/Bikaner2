function CartPanel({ cart, setCart }) {

  const updateQty = (id, change) => {
    setCart(cart.map(i =>
      i.id === id ? { ...i, qty: i.qty + change } : i
    ).filter(i => i.qty > 0));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = cart.reduce((s, i) => s + (i.price * i.qty * i.gst / 100), 0);
  const total = subtotal + gst;

  return (
    <div className="w-1/3 bg-white p-5 shadow-xl flex flex-col">

      <h2 className="text-lg font-bold mb-4">Cart</h2>

      {/* ITEMS */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {cart.map(i => (
          <div key={i.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
            
            <div>
              <p className="font-medium">{i.name}</p>
              <p className="text-sm text-gray-500">₹{i.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(i.id, -1)} className="px-2 bg-gray-200 rounded">-</button>
              <span>{i.qty}</span>
              <button onClick={() => updateQty(i.id, 1)} className="px-2 bg-gray-200 rounded">+</button>
            </div>

          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="border-t pt-4">
        <p className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </p>

        <p className="flex justify-between text-gray-600">
          <span>GST</span>
          <span>₹{gst.toFixed(2)}</span>
        </p>

        <h3 className="flex justify-between text-xl font-bold mt-2">
          <span>Total</span>
          <span>₹{Math.round(total)}</span>
        </h3>
      </div>

      {/* PAY BUTTON */}
      <button className="mt-4 w-full bg-black text-white py-3 rounded-2xl text-lg hover:opacity-90">
        Pay Now
      </button>

    </div>
  );
}

export default CartPanel;