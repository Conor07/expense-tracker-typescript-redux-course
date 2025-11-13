import React from "react";
import { useAppSelector } from "../hooks/hooks";

const ExpenseHistory = () => {
  const expenseHistory = useAppSelector(
    (state) => state.expense.expenseHistory
  );

  return (
    <div style={{ width: "100%" }}>
      {expenseHistory.map((ex, i) => (
        <div
          key={i}
          className={`d-flex gap-3 shadow-sm p-2 my-2 d-flex  rounded text-white ${
            ex.amount < 0 ? "bg-danger" : "bg-success"
          }`}
        >
          <div>{ex.expenseName}</div>
          <div>{ex.amount}</div>
        </div>
      ))}

      {expenseHistory.length === 0 && (
        <div className="p-1 my-3">No Transactions Yet</div>
      )}
    </div>
  );
};

export default ExpenseHistory;
