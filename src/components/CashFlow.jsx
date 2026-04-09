function CashFlow({ goBack }) {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <button onClick={goBack} className="mb-4 bg-black text-white px-4 py-2 rounded-xl">
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Cash Flow</h1>

      <div className="bg-white p-6 rounded-2xl shadow">
        <p>Total Cash: ₹0</p>
        <p>UPI: ₹0</p>
        <p>Card: ₹0</p>
      </div>

    </div>
  );
}

export default CashFlow;