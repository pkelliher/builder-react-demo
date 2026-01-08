import React from "react";

export default function LandingPage({ onStart }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to SpendWise 💰</h1>
      <p>Your smart budgeting companion</p>
      <button onClick={onStart}>Get Started</button>
    </div>
  );
}
