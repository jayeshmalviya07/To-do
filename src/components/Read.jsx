import { Delete } from "./Delete";

export const Read = ({ todos, setTodos }) => {
  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    );
    setTodos(updatedTodos);
  };

  if (todos.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50/80 py-8 text-center text-slate-500">
        No tasks yet. Add one above.
      </p>
    );
  }

  return (
    <ol className="flex flex-col gap-2 list-none p-0 m-0">
      {todos.map((todo) => (
        <li
          key={todo.id}
          onClick={() => toggleComplete(todo.id)}
          className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:border-slate-300 hover:shadow cursor-pointer select-none"
        >
          <span
            className={`flex-1 min-w-0 text-slate-800 transition ${
              todo.isCompleted
                ? "line-through text-slate-500"
                : ""
            }`}
          >
            {todo.title}
          </span>
          {todo.isCompleted && (
            <span className="shrink-0 text-emerald-500" aria-hidden>
              ✓
            </span>
          )}
          <Delete id={todo.id} todos={todos} setTodos={setTodos} />
        </li>
      ))}
    </ol>
  );
};