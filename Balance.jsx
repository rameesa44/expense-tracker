export default function Balance({ transactions }) {
  const amounts = transactions.map((t) => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

  return (
    <div className="text-center mb-4">
    <h4 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
      Your Balance
</h4>


      <h1 className="text-4xl font-bold text-green-600">${total}</h1>
    </div>
  );
}
