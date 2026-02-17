import { useMemo, useState } from "react";
import Header from "../components/Header";
import TodoList from "../components/TodoList";
import { useTodos, useTodoDispatch } from "../context/hooks";
import { ACTIONS } from "../context/actions";

export default function Home() {
  const todos = useTodos();
  const dispatch = useTodoDispatch();

  const [filter, setFilter] = useState("all"); // all | completed | pending
  const [query, setQuery] = useState("");

  // Derived list based on filter + search
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return todos.filter((t) => {
      if (filter === "completed" && !t.completed) return false;
      if (filter === "pending" && t.completed) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [todos, filter, query]);

  function handleToggle(id) {
    dispatch({ type: ACTIONS.TOGGLE, payload: id });
  }

  function handleDelete(id) {
    if (confirm("Delete this todo?")) dispatch({ type: ACTIONS.DELETE, payload: id });
  }

  return (
    <div>
      <Header search={query} onSearch={setQuery} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-lg border bg-white">
          {[
            { key: "all", label: "All" },
            { key: "completed", label: "Completed" },
            { key: "pending", label: "Pending" },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`px-4 py-2 text-sm ${filter === btn.key ? "bg-indigo-600 text-white" : "text-gray-600"}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="ml-auto text-sm text-gray-500">
          Showing <strong className="text-gray-700">{visible.length}</strong> of <strong>{todos.length}</strong>
        </div>
      </div>

      <div className="space-y-4">
        <TodoList todos={visible} onToggle={handleToggle} onDelete={handleDelete} />
      </div>
    </div>
  );
}
