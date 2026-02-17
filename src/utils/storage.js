const STORAGE_KEY = "todos_v1";

// Load todos (returns empty array if none stored)
export function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // ensure dates are numbers (createdAt may be stored as number)
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to load todos:", err);
    return [];
  }
}

// Save todos array to localStorage
export function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (err) {
    console.error("Failed to save todos:", err);
  }
}
