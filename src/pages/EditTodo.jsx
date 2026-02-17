import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTodos, useTodoDispatch } from "../context/hooks";
import { ACTIONS } from "../context/actions";

export default function EditTodo() {
  const { id } = useParams();
  const todos = useTodos();
  const dispatch = useTodoDispatch();
  const navigate = useNavigate();

  const todo = todos.find((t) => String(t.id) === String(id));

  // Initialize from the found todo to avoid setState inside effect
  const [title, setTitle] = useState(() => (todo ? todo.title : ""));
  const [description, setDescription] = useState(() => (todo ? todo.description || "" : ""));
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    dispatch({ type: ACTIONS.UPDATE, payload: { id: todo.id, title: title.trim(), description: description.trim() } });
    navigate("/", { replace: true });
  }

  if (!todo) {
    return (
      <div className="p-6 bg-white rounded shadow">
        <h2 className="text-lg font-semibold">Todo not found</h2>
        <p className="text-sm text-gray-500 mt-2">The requested todo does not exist or was removed.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Edit todo</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700">Update</button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
