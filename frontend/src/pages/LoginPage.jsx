import { useState } from "react";
import { api } from "../api/api";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/auth/login", { email, password });
    onLogin();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Clave" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Ingresar</button>
    </form>
  );
}