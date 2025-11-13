import React from "react";
import { useAppSelector } from "../hooks/hooks";
import { Stack } from "react-bootstrap";

const IncomeAndExpense = () => {
  const { income, expense } = useAppSelector((state) => state.expense);
  return (
    <div className="card show px-1 py-3 mt-3">
      <Stack direction="horizontal" className="gap-5 px-5">
        <div className="mx-auto d-flex flex-column text-center">
          <div className="fw-bold">Income</div>

          <span className="text-success">£ {income}</span>
        </div>

        <div className="mx-auto d-flex flex-column text-center">
          <div className="fw-bold">Expense</div>

          <span className="text-danger">£ {expense}</span>
        </div>
      </Stack>
    </div>
  );
};

export default IncomeAndExpense;
