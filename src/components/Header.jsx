import { Link } from "react-router-dom";

// Reusable header with app title and navigation
export default function Header({ search = "", onSearch = () => {} }) {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <Link to="/" className="text-2xl font-semibold text-gray-800">
          ✅ To‑Do App
        </Link>
        <span className="text-sm text-gray-500">— clean, responsive & persistent</span>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <input
          aria-label="Search todos by title"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 sm:flex-none px-3 py-2 rounded-lg border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Search by title..."
        />

        <Link
          to="/add"
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          + Add
        </Link>
      </div>
    </header>
  );
}
