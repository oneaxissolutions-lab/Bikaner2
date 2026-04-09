function Invoice({ order, goBack }) {
  if (!order) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧾 Invoice</h2>

      <p><b>Date:</b> {order.time}</p>

      <hr />

      {order.items.map(item => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{item.name} x {item.qty}</span>
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}

      <hr />

      <p>Subtotal: ₹{order.subtotal}</p>
      <p>GST: ₹{order.gst.toFixed(2)}</p>
      <h3>Total: ₹{order.total.toFixed(2)}</h3>

      <button onClick={() => window.print()}>
        Print Bill
      </button>

      <button onClick={goBack}>
        Back
      </button>
    </div>
  );
}

export default Invoice;