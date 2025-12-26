import { useSelector, useDispatch } from "react-redux";
import { deleteExpense } from "../Redux/ActionCreators";
import { FaTrash } from "react-icons/fa";

const ExpenseTable = () => {
  const expenses = useSelector((state) => state.expenses);
  const dispatch = useDispatch();

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Montant</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((e) => (
          <tr key={e.id}>
            <td>{e.title}</td>
            <td>{e.amount}</td>
            <td>
              <FaTrash
                style={{ cursor: "pointer", color: "red" }}
                onClick={() => dispatch(deleteExpense(e.id))}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpenseTable;
