import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import SignInForm from "./components/SignInForm";
import BudgetForm from "./components/BudgetForm";
import UserList from "./components/UserList";
import useUsers from "./hooks/useUsers";

function App() {
  const { users, addUser } = useUsers();
  const [step, setStep] = useState("landing"); // landing, signin, budget
  const [currentUser, setCurrentUser] = useState(null);

  const handleStart = () => setStep("signin");

  const handleLogin = (user) => {
    addUser(user); // append to user list
    setCurrentUser(user);
    setStep("budget");
  };

  const handleBudgetUpdate = (budget) => {
    console.log("Budget updated:", budget);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {step === "landing" && <LandingPage onStart={handleStart} />}
      {step === "signin" && <SignInForm onLogin={handleLogin} />}
      {step === "budget" && (
        <>
          <h1 style={{ textAlign: "center" }}>Welcome, {currentUser.email}</h1>
          <BudgetForm salary={0} onUpdate={handleBudgetUpdate} />
          <UserList users={users} />
        </>
      )}
    </div>
  );
}

export default App;

