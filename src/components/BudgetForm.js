import React, { useState } from "react";

export default function BudgetForm({ salary, onUpdate }) {
  const [budget, setBudget] = useState({
    salary: salary || 0,
    rent: 0,
    food: 0,
    utilities: 0,
    car: 0,
    misc: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBudget(prev => ({ ...prev, [name]: Number(value) }));
    onUpdate({ ...budget, [name]: Number(value) });
  };

  const remaining = budget.salary - (budget.rent + budget.food + budget.utilities + budget.car + budget.misc);

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {Object.keys(budget).map(key => (
        <input
          key={key}
          type="number"
          name={key}
          placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
          value={budget[key]}
          onChange={handleChange}
        />
      ))}
      <p>Remaining budget: ${remaining}</p>
    </div>
  );
}
