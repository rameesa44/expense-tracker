export default function IncomeExpenses({ transactions }) {
  const amounts = transactions.map((t) => t.amount);

  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter((a) => a < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  return (
    <div className="flex justify-between bg-grey-100 p-4 rounded-lg shadow mb-5">
    <div className="text-center w-1/2 border-r">
    <h4 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
  INCOME
</h4>

    <p className="text-green-500 font-bold">${income}</p>
    </div>
    <div className="text-center w-1/2">
    <h4 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">EXPENSE</h4>
    <p className="text-red-500 font-bold">${expense}</p>
    </div>
    </div>
  );
}
