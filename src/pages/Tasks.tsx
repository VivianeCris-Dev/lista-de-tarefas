import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";

interface Task {
  id: string;
  name: string;
  details: string;
  completed: boolean;
}

function Tasks() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tarefas");
      if (!saved || !id) return;
      const list: Task[] = JSON.parse(saved);
      setTask(list.find((t) => t.id === id) || null);
    } catch {
      setTask(null);
    }
  }, [id]);

  const handleDelete = () => {
    const saved = localStorage.getItem("tarefas");
    if (!saved || !id) return;

    const list = JSON.parse(saved);
    const updated = list.filter((t: Task) => t.id !== id);

    localStorage.setItem("tarefas", JSON.stringify(updated));

    navigate("/");
  };

  const handleToggleCompleted = () => {
    const saved = localStorage.getItem("tarefas");
    if (!saved || !id) return;

    const list: Task[] = JSON.parse(saved);

    const updated = list.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );

    localStorage.setItem("tarefas", JSON.stringify(updated));

    setTask(updated.find((t) => t.id === id) || null);
  };

  if (!task) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-blue-800 text-white">
        <p>Tarefa não encontrada.</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center flex-col h-screen w-screen bg-blue-800 text-white">
      <div className="flex w-full p-5 items-center">
        <button onClick={() => navigate("/")}>
          <img
            className="w-24 cursor-pointer"
            src="/arrow-left.svg"
            alt="Voltar"
          />
        </button>

        <h1 className="ml-4 text-2xl font-bold">Detalhes da Tarefa</h1>
      </div>

      <div className="flex flex-col items-center justify-center max-w-md w-full bg-blue-300 rounded-lg p-5">
        <h1
          className={`text-md font-bold mt-5 ${
            task.completed ? "line-through text-gray-600" : "text-black"
          }`}
        >
          {task.name}
        </h1>

        <hr className="border border-gray-800 mb-8 mt-3 w-full" />

        <p className="mt-2">{task.details || "Sem detalhes."}</p>
      </div>

      <div className="flex gap-3 mt-6 max-[370px]:flex-col">
        <button
          onClick={() => navigate(`/?edit=${task.id}`)}
          className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
        >
          Editar
        </button>

        <button
          onClick={handleToggleCompleted}
          className={`px-5 py-2 font-semibold rounded-lg active:scale-95 transition-all
            ${
              task.completed
                ? "bg-yellow-600 hover:bg-yellow-700"
                : "bg-green-600 hover:bg-green-700"
            }
          `}
        >
          {task.completed ? "Desmarcar" : "Concluir"}
        </button>

        <button
          onClick={handleDelete}
          className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 active:scale-95 transition-all"
        >
          Remover
        </button>
      </div>

      <Footer />
    </div>
  );
}

export default Tasks;
