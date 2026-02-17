import TodoItem from "./TodoItem";

export default function TodoList({ todos = [], onToggle, onDelete }) {
  if (!todos.length) {
    return (
      <div className="py-12">
        <p className="text-center text-gray-400">No todos found — add your first task!</p>
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
