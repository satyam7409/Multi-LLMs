import { createContext, useContext, useState } from "react";

// 1. Create the context
const ModelContext = createContext();

// 2. Create a provider component
export function ModelProvider({ children }) {
  const [selectedModels, setSelectedModels] = useState([]); // example state

  return (
    <ModelContext.Provider value={{ selectedModels, setSelectedModels }}>
      {children}
    </ModelContext.Provider>
  );
}

// 3. Custom hook for easy access
export function useModelContext() {
  return useContext(ModelContext);
}
