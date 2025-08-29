import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Footer from "./Footer";

interface Task {
  id: string;
  name: string;
  details: string;
  completed: boolean;
}

function Main() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tarefas");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(task));
  }, [task]);

  const handleAddTarefa = () => {
    if (!name.trim()) return;

    const newTask: Task = {
      id: uuidv4(),
      name: name.trim(),
      details: details.trim(),
      completed: false,
    };

    setTask((prev) => [...prev, newTask]);
    setName("");
    setDetails("");
  };

  const handleVerDetalhes = (id: string) => {
    navigate(`/tasks/${id}`);
  };

  const handleExcluirTarefa = (id: string) => {
    setTask((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggleCompleted = (id: string) => {
    setTask((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="flex items-center justify-center flex-col h-screen w-screen bg-blue-800">
      <div
        className="flex flex-col items-center justify-center mt-10 bg-blue-900 p-8 rounded-lg max-[477px]:w-80 max-[341px]:w-64 
      max-[268px]:w-48"
      >
        <input
          type="text"
          placeholder="Digite a tarefa"
          className="bg-blue-400/50 rounded-md text-black p-1 mb-3 w-96 rounded-lg max-[477px]:w-64 max-[341px]:w-48  max-[268px]:w-40"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Detalhes da tarefa"
          className="bg-blue-400/50 rounded-md text-black p-1 mb-5 w-96 h-24 rounded-lg max-[477px]:w-64 max-[341px]:w-48 max-[341px]:text-sm  
          max-[268px]:w-40"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <button className="hover:text-white mb-5" onClick={handleAddTarefa}>
          Adicionar tarefa
        </button>

        {task.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between w-96 bg-blue-800 p-2 rounded-lg mb-1 max-[477px]:w-64  max-[341px]:w-48 max-[268px]:w-40"
          >
            <span
              onClick={() => handleToggleCompleted(task.id)}
              className={`cursor-pointer max-[341px]:text-sm
                ${task.completed ? "line-through text-gray-400" : ""}`}
            >
              {task.name}
            </span>
            <div className="flex gap-3">
              <button onClick={() => handleExcluirTarefa(task.id)}>
                {" "}
                <img src="/bin.svg" alt="Lixeira" />
              </button>
              <button onClick={() => handleVerDetalhes(task.id)}>
                <img src="/arrow.svg" alt="Ver mais" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Main;
