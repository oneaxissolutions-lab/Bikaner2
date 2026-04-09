import { useState } from "react";

function Expense({ goBack }) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const save = () => {
    alert("Expense Saved ✅");
    setAmount("");
    setNote("");
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <button onClick={goBack} className="mb-4 bg-black text-white px-4 py-2 rounded-xl">
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Add Expense</h1>

      <div className="bg-white p-6 rounded-2xl shadow space-y-4">
        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 w-full rounded-xl"
        />

        <input
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border p-2 w-full rounded-xl"
        />

        <button onClick={save} className="bg-black text-white px-4 py-2 rounded-xl">
          Save
        </button>
      </div>

    </div>
  );
}

export default Expense;