export default function Transaction({ transaction, deleteTransaction }) {
  const sign = transaction.amount < 0 ? "-" : "+";

  return (
    <li
      className={`flex justify-between bg-white shadow p-3 mb-2 border-r-4 ${
        transaction.amount < 0 ? "border-red-500" : "border-green-500"
      }`}
    >
      <span>{transaction.text}</span>

      <div className="flex items-center gap-3">
        <span className="font-bold">
          {sign}${Math.abs(transaction.amount)}
        </span>

        <button
          onClick={() => deleteTransaction(transaction.id)}
          className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
        >
          X
        </button>
      </div>
    </li>
  );
}
