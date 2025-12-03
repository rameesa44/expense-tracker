import Transaction from "./Transaction";

export default function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="mb-5">
      <h3 className="font-semibold text-gray-700 mb-2">History</h3>

      <ul>
        {transactions.map((t) => (
          <Transaction
            key={t.id}
            transaction={t}
            deleteTransaction={deleteTransaction}
          />
        ))}
      </ul>
    </div>
  );
}
