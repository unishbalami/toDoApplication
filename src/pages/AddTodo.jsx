import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTodoDispatch } from "../context/hooks";
import { ACTIONS } from "../context/actions";
import { uid } from "../utils";

export default function AddTodo() {
  const dispatch = useTodoDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    const newTodo = {
      id: uid(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    dispatch({ type: ACTIONS.ADD, payload: newTodo });
    navigate("/", { replace: true });
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Add new todo</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="Short descriptive title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="More details about the task"
          />
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded shadow hover:bg-indigo-700">Save</button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
