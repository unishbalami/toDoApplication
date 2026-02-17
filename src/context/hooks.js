import { useContext } from "react";
import { TodoStateContext, TodoDispatchContext } from "./contexts";

export function useTodos() {
  const ctx = useContext(TodoStateContext);
  if (ctx === undefined) throw new Error("useTodos must be used within TodoProvider");
  return ctx;
}

export function useTodoDispatch() {
  const ctx = useContext(TodoDispatchContext);
  if (ctx === undefined) throw new Error("useTodoDispatch must be used within TodoProvider");
  return ctx;
}


