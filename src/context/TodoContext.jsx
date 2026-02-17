import React, { useEffect, useReducer } from "react";
import { loadTodos, saveTodos } from "../utils/storage";
import { ACTIONS } from "./actions";
import { TodoStateContext, TodoDispatchContext } from "./contexts";

// Reducer implementing required operations
function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD: {
      return [action.payload, ...state];
    }
    case ACTIONS.UPDATE: {
      return state.map((t) => (t.id === action.payload.id ? { ...t, ...action.payload } : t));
    }
    case ACTIONS.DELETE: {
      return state.filter((t) => t.id !== action.payload);
    }
    case ACTIONS.TOGGLE: {
      return state.map((t) => (t.id === action.payload ? { ...t, completed: !t.completed } : t));
    }
    case ACTIONS.SET: {
      return action.payload;
    }
    default:
      return state;
  }
}

// Provider that loads/saves from localStorage and exposes state + dispatch
export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, [], () => loadTodos());

  // Persist on every change
  useEffect(() => {
    saveTodos(state);
  }, [state]);

  return (
    <TodoStateContext.Provider value={state}>
      <TodoDispatchContext.Provider value={dispatch}>{children}</TodoDispatchContext.Provider>
    </TodoStateContext.Provider>
  );
}

