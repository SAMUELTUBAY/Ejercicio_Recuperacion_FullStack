import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function UserData() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/me").then(res => setUser(res.data));
  }, []);

  if (!user) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Datos del Usuario</h2>
      <input value={user.nombre} readOnly />
      <input value={user.apellido} readOnly />
    </div>
  );
}