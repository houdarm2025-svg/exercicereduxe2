import { useState } from "react";
import { useDispatch } from "react-redux";
import { setBudget } from "../Redux/ActionCreators";

const BudgetForm = () => {
  const [budget, setBudgetValue] = useState("");
  const dispatch = useDispatch();

  const addBudget = () => {
    dispatch(setBudget(budget));
    setBudgetValue("");
  };

  return (
    <div>
      <input
        type="number"
        value={budget}
        onChange={(e) => setBudgetValue(e.target.value)}
        placeholder="Donner votre budget"
      />
      <br />
      <button
        onClick={addBudget}
        style={{
          backgroundColor: "blue",
          color: "white",
          borderRadius: "10px",
        }}
      >
        Ajouter Budget
      </button>
    </div>
  );
};

export default BudgetForm;
