import { createContext } from "react";

// Separated contexts so files that export components don't also export helpers (prevents react-refresh rule)
export const TodoStateContext = createContext(null);
export const TodoDispatchContext = createContext(null);
