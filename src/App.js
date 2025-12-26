import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import BudgetForm from "./components/BudgetForm";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <SummaryCards />
      <BudgetForm />
      <ExpenseForm />
      <ExpenseTable />
    </div>
  );
}

export default App;
