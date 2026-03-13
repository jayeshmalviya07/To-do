export const Delete = ({ id, todos, setTodos }) => {
  const handleDelete = (e) => {
    e.stopPropagation();
    const remainingTodos = todos.filter((todo) => todo.id !== id);
    setTodos(remainingTodos);
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="shrink-0 rounded-md px-2.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:ring-offset-1"
    >
      Delete
    </button>
  );
};