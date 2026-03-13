import { useState, useEffect } from "react";
import { Write } from "./components/Write";
import { Read } from "./components/Read";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("my-todos-list");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("my-todos-list", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-taupe-100 via-taupe-500 to-taupe-800 py-6 px-4 sm:py-10 sm:px-6 lg:py-12 lg:px-8">
      <div className="mx-auto w-full max-w-lg bg-white rounded-2xl shadow-xl shadow-slate-200/50 ring-1 ring-slate-200/60 p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight mb-6 sm:mb-8 text-center">
          My Tasks
        </h1>

        <Write setTodos={setTodos} todos={todos} />

        <div className="mt-6 sm:mt-8">
          <Read todos={todos} setTodos={setTodos} />
        </div>
      </div>
    </div>
  );
}

export default App;
