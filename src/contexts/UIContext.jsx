// contexts/UIContext.js (ملف جديد)

import { createContext, useContext, useState } from "react";

const UIContext = createContext(undefined);

export const UIProvider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const value = { isSidebarOpen, setIsSidebarOpen };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return context;
};