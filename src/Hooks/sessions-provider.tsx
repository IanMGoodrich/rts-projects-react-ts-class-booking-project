import { useContext } from "react";
import { SessionsContext } from "../Store/sessions-context";

export const useSessionsContext = () => {
  const context = useContext(SessionsContext);
  if (!context) {
    throw new Error("useSessionsContext must be used within a context provider.");
  }  
  return context;
};