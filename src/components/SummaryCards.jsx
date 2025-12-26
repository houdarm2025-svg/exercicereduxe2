import { useSelector } from "react-redux";

const SummaryCards = () => {
  const budget = useSelector((state) => state.budget);
  const expenses = useSelector((state) => state.expenses);

  const totalExpenses = expenses.reduce(
    (s, e) => s + e.amount,
    0
  );

  const diff = budget - totalExpenses;

  const styleDiff =
    diff >= 0
      ? { background: "#5cf69e", border: "5px solid #29e379", padding: 10 }
      : { background: "#ef4444", border: "5px solid #be123c", padding: 10 };

  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div>💰 Budget : {budget}</div>
      <div>💸 Dépenses : {totalExpenses}</div>
      <div style={styleDiff}>⚖️ Écart : {diff}</div>
    </div>
  );
};

export default SummaryCards;
