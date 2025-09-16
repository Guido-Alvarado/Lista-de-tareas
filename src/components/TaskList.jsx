function TaskList({ tasks, onDelete }) {
  if (tasks.length === 0) return <p>Cargando tareas...</p>;

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {task.title}{" "}
          <button onClick={() => onDelete(index)} style={{ color: "red" }}>
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
