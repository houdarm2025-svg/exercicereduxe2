import { useState } from "react";
import { useDispatch } from "react-redux";
import { addExpense } from "../Redux/ActionCreators";

const ExpenseForm = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const dispatch = useDispatch();

  const add = () => {
    dispatch(
      addExpense({
        id: Date.now(),
        title: title,
        amount: Number(amount),
      })
    );
    setTitle("");
    setAmount("");
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nom dépense"
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Montant"
      />
      <button onClick={add}>Ajouter Dépense</button>
    </div>
  );
};

export default ExpenseForm;
