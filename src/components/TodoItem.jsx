import { Link } from "react-router-dom";

// Single todo row — visual differences when completed
export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      className={`flex items-start justify-between gap-4 p-4 rounded-lg border border-gray-100 bg-white shadow-sm transition hover:shadow-md`
    }
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-1 w-5 h-5 text-indigo-600 rounded"
          aria-label={`Mark ${todo.title} as ${todo.completed ? "pending" : "completed"}`}
        />

        <div>
          <h3
            className={`text-sm font-medium ${todo.completed ? "line-through text-gray-400" : "text-gray-800"}`}
          >
            {todo.title}
          </h3>
          {todo.description && (
            <p className={`text-sm mt-1 ${todo.completed ? "text-gray-400" : "text-gray-500"}`}>
              {todo.description}
            </p>
          )}
          <div className="text-xs text-gray-400 mt-2">{new Date(todo.createdAt).toLocaleString()}</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          to={`/edit/${todo.id}`}
          className="px-3 py-1 text-xs bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(todo.id)}
          className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
