import { useState } from "react";

export default function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Math.floor(Math.random() * 100000),
      text,
      amount: +amount,
    };

    addTransaction(newTransaction);
    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="font-semibold text-gray-700 mb-3">Add new transaction</h3>

      <div className="mb-3">
        <label className="block text-gray-600">Text</label>
        <input
          className="w-full border p-2 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text"
        />
      </div>

      <div className="mb-3">
        <label className="block text-gray-600">
          Amount (negative - expense, positive - income)
        </label>
        <input
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          type="number"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded mt-2 cursor-pointer"
      >
        Add Transaction
      </button>
    </form>
  );
}
