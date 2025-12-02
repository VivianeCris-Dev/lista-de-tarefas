import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Footer from "../components/Footer";

interface Task {
  id: string;
  name: string;
  details: string;
  completed: boolean;
}

function Main() {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [task, setTask] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("tarefas");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(task));
  }, [task]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const editParam = params.get("edit");

    if (!editParam) {
      setIsEditing(false);
      setEditId(null);
      setName("");
      setDetails("");
      return;
    }

    const found = task.find((t) => t.id === editParam);
    if (found) {
      setName(found.name);
      setDetails(found.details);
      setEditId(found.id);
      setIsEditing(true);
    }
  }, [location.search, task]);

  const handleAddTask = () => {
    if (!name.trim()) return;

    const newTask: Task = {
      id: uuidv4(),
      name: name.trim(),
      details: details.trim(),
      completed: false,
    };

    setTask([...task, newTask]);
    setName("");
    setDetails("");
  };

  const handleUpdateTask = () => {
    if (!editId) return;

    setTask((prev) =>
      prev.map((t) =>
        t.id === editId
          ? { ...t, name: name.trim(), details: details.trim() }
          : t
      )
    );

    setName("");
    setDetails("");
    setEditId(null);
    setIsEditing(false);

    navigate("/", { replace: true });
  };

  const handleDeleteTask = (id: string) => {
    setTask((prev) => prev.filter((t) => t.id !== id));

    if (editId === id) {
      setName("");
      setDetails("");
      setEditId(null);
      setIsEditing(false);
    }
  };

  const handleToggleCompleted = (id: string) => {
    setTask((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleEdit = (id: string) => {
    navigate(`/?edit=${id}`);
  };

  const handleCancelEdit = () => {
    setName("");
    setDetails("");
    setEditId(null);
    setIsEditing(false);
    navigate("/", { replace: true });
  };

  const handleSeeDetails = (id: string) => navigate(`/tasks/${id}`);

  return (
    <div className="flex items-center justify-center flex-col h-screen w-screen bg-blue-800 text-white">
      <h1 className="mt-[75px] text-black">Adicionar Tarefas</h1>

      <div className="flex flex-col items-center justify-center mt-10 bg-blue-900 p-8 rounded-lg max-w-md w-full">
        <input
          type="text"
          placeholder="Digite o título da tarefa"
          className="bg-blue-400/50 rounded-md text-white p-1 mb-3 w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Detalhes da tarefa"
          className="bg-blue-400/50 rounded-md text-white p-1 mb-5 w-full h-24"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <div className="flex gap-5 mb-5">
          {isEditing ? (
            <>
              <button
                className="hover:text-gray-300"
                onClick={handleUpdateTask}
              >
                Salvar
              </button>
              <button
                className="hover:text-gray-300"
                onClick={handleCancelEdit}
              >
                Cancelar
              </button>
            </>
          ) : (
            <button className="hover:text-gray-300" onClick={handleAddTask}>
              Adicionar
            </button>
          )}
        </div>

        {task.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-blue-800 p-2 rounded-lg w-full mb-1"
          >
            <span
              onClick={() => handleToggleCompleted(t.id)}
              className={`cursor-pointer ${
                t.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {t.name}
            </span>

            <div className="flex gap-3">
              <button onClick={() => handleEdit(t.id)}>
                <img src="/edit.svg" alt="Editar" />
              </button>

              <button onClick={() => handleDeleteTask(t.id)}>
                <img src="/bin.svg" alt="Excluir" />
              </button>

              <button onClick={() => handleSeeDetails(t.id)}>
                <img src="/arrow.svg" alt="Detalhes" />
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
