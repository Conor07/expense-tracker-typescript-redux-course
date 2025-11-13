import React, { useState } from "react";
import { useAppDispatch } from "../hooks/hooks";
import {
  addExpenseToHistory,
  calculateBalance,
  calculateExpense,
  calculateIncome,
  type IExpense,
} from "../redux/features/expenseSlice";
import { Button, Form } from "react-bootstrap";

const TransactionForm = () => {
  const dispatch = useAppDispatch();

  const [expense, setExpense] = useState<IExpense>({
    expenseName: "",
    amount: "",
  });

  const onChange = <K extends keyof IExpense>(key: K, value: IExpense[K]) => {
    setExpense({ ...expense, [key]: value });
  };

  return (
    <div className="mt-3 d-flex flex-column justify-content-center">
      <h3 className="border-bottom border-2">Add New Transaction</h3>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Text</Form.Label>

        <Form.Control
          name="expenseName"
          type="text"
          placeholder="Enter Text"
          onChange={(e) => {
            onChange(e.target.name as keyof IExpense, e.target.value);
          }}
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Amount</Form.Label>

        <Form.Control
          name="amount"
          type="text"
          placeholder="Enter Amount"
          onChange={(e) => {
            onChange(e.target.name as keyof IExpense, e.target.value);
          }}
        />
      </Form.Group>

      <Button
        className="align-self-center"
        onClick={() => {
          if (
            typeof expense.amount === "string" &&
            !isNaN(parseFloat(expense.amount))
          ) {
            dispatch(addExpenseToHistory(expense));

            dispatch(calculateBalance());

            dispatch(calculateExpense());

            dispatch(calculateIncome());
          }
        }}
      >
        Add Transaction
      </Button>
    </div>
  );
};

export default TransactionForm;
