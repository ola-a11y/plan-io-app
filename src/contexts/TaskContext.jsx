import { createContext, useContext, useReducer, useEffect } from "react"; 
import listsReducer from "../store/listsReducer";
import { initialState } from "../store/initialState";

const TaskContext = createContext(undefined);

// localStorage
const loadState = () => {
  try {
    const savedState = localStorage.getItem("todoTasksState"); 
    return savedState ? JSON.parse(savedState) : initialState;
  } catch (e) {
    console.error("Failed to load state from localStorage", e);
    return initialState;
  }
};

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(listsReducer, initialState, loadState);

  useEffect(() => {
    try {
      localStorage.setItem("todoTasksState", JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [state]); 

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
};