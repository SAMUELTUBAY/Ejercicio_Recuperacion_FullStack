import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const completeTask = async (id) => {
    if (window.confirm("¿Marcar como completa?")) {
      await api.put(`/tasks/${id}/complete`);
      loadTasks();
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm("¿Eliminar tarea?")) {
      await api.delete(`/tasks/${id}`);
      loadTasks();
    }
  };

  useEffect(() => { loadTasks(); }, []);

  return (
    <div>
      <h2>Tareas</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Completa</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(t => (
            <tr key={t.id}>
              <td>{t.nombre}</td>
              <td>{t.descripcion}</td>
              <td>{t.estaCompleta ? "Sí" : "No"}</td>
              <td>
                <button onClick={() => completeTask(t.id)}>Completar</button>
                <button onClick={() => deleteTask(t.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}