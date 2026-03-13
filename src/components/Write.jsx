import { useState } from "react";
import { nanoid } from "nanoid";

export const Write = ({ setTodos, todos }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTodo = {
      id: nanoid(),
      title: input.trim(),
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:gap-2">
      <input
        onChange={(e) => setInput(e.target.value)}
        value={input}
        type="text"
        placeholder="Add a task..."
        className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm transition focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400/30"
      />
      <button
        type="submit"
        className="shrink-0 rounded-lg bg-slate-700 px-4 py-2.5 font-medium text-white shadow-sm transition hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 active:bg-slate-800"
      >
        Add
      </button>
    </form>
  );
};