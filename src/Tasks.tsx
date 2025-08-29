import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "./Footer";

interface Task {
  id: string;
  name: string;
  details: string;
}

function Tasks() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tarefas");
    if (savedTasks && id) {
      const lis: Task[] = JSON.parse(savedTasks);
      const found = lis.find((t) => t.id === id);
      setTask(found ?? null);
    }
  }, [id]);

  const handleVoltar = () => {
    navigate("/");
  };

  if (!task) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-blue-800 text-white">
        <div className="text-center">
          <p className="text-xl mb-4">Tarefa não encontrada.</p>
          <button
            onClick={handleVoltar}
            className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center flex-col h-screen w-screen bg-blue-800 text-white">
      <div
        className="flex  w-full p-5 items-center max-[477px]:w-80 max-[341px]:w-64 
      max-[268px]:w-48"
      >
        <button onClick={handleVoltar}>
          <img className="w-24" src="/arrow-left.svg" alt="Voltar" />
        </button>
        <h1 className="ml-4 text-2xl font-bold max-[268px]:text-lg">
          Detalhes da Tarefa
        </h1>
      </div>

      <div
        className="flex items-center justify-center h-md w-md bg-blue-900 p-8 rounded-lg max-[477px]:w-80 max-[341px]:w-64 
      max-[268px]:w-48"
      >
        <div className="flex flex-col items-center justify-center  max-[477px]:w-64 max-[341px]:w-48  max-[268px]:w-40">
          <h1 className="text-md font-bold text-black ml-4 max-[268px]:text-lg">
            {task.name}
          </h1>
          <hr className="border border-gray-300 mb-8 mt-3 w-full" />
          <p className="mt-2">{task.details || "Sem detalhes."}</p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Tasks;
