import { SET_BUDGET, ADD_EXPENSE, DELETE_EXPENSE } from "./ActionTypes";

const initial_state = {
  budget: 0,
  expenses: [],
};

const ReducerBudget = (state = initial_state, action) => {
  switch (action.type) {
    case SET_BUDGET:
      return {
        ...state,
        budget: Number(action.payload),
      };

    case ADD_EXPENSE:
      return {
        ...state,
        expenses: [...state.expenses, action.payload],
      };

    case DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(
          (e) => e.id !== action.payload
        ),
      };

    default:
      return state;
  }
};

export default ReducerBudget;
