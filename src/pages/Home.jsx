import { useEffect, useState } from "react";
import TaskList from "../components/TaskList";
import { tasks as initialTasks } from "../data/tasks";
import { useNavigate } from "react-router-dom";

function Home() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Lista de Tareas";
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(storedTasks.length ? storedTasks : initialTasks);
  }, []);

  // Función para eliminar una tarea por índice
  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h1>Mis Tareas</h1>
      <button onClick={() => navigate("/add")}>Agregar Tarea</button>
      <TaskList tasks={tasks} onDelete={handleDelete} />
    </div>
  );
}

export default Home;
