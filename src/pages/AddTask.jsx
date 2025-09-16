import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    storedTasks.push({ title: data.title });
    localStorage.setItem("tasks", JSON.stringify(storedTasks));
    navigate("/"); 
  };

  return (
    <div>
      <h1>Agregar Tarea</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("title", { required: true })} placeholder="Título de la tarea" />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}

export default AddTask;
