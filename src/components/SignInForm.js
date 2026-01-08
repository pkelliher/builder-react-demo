import React, { useState } from "react";

export default function SignInForm({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo, we just call onLogin
    onLogin({ email, password, remember });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", maxWidth: "400px", margin: "0 auto", gap: "1rem" }}>
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        required 
      />
      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
        required 
      />
      <label>
        <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember me for 30 days
      </label>
      <button type="submit">Sign In / Sign Up</button>
    </form>
  );
}
