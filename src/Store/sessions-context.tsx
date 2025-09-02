import { createContext, useContext, useReducer, type ReactNode, type FC } from "react";
// import { type Session } from "../Utilities/types";

export type Session = {
  id: string;
  title: string;
  summary: string;
  description: string;
  date: string;
  image: string;
  duration: number;
};

type BookingsState = {
  booked: Session[];
};

type SessionContextValue = BookingsState & {
  bookSession: (session: Session) => void;
  cancelSession: (id: string) => void;
};

const SessionsContext = createContext<SessionContextValue | null>(null);

export const useSessionsContext = () => {
  const context = useContext(SessionsContext);
  if (!context) {
    throw new Error("useSessionsContext must be used within a context provider.");
  }
  console.log('USE SESSION CONTEXT CALLED: CURRENT CONTEXT',context);
  
  return context;
};

type BookSession = { type: "BOOK_SESSION"; session: Session };
type CancelSession = { type: "CANCEL_SESSION"; sessionId: string };

type Action = BookSession | CancelSession;

const sessionsReducer = (state: BookingsState, action: Action): BookingsState => {
  if (action.type === "BOOK_SESSION") {
     if(state.booked.some((session) => session.id === action.session.id)) {
      return state;
     }
     console.log('reducer', action);
     
     return {booked: state.booked.concat(action.session)};
  }

  if (action.type === "CANCEL_SESSION") {
    return {
      booked: state.booked.filter((session) => session.id !== action.sessionId),
    };
  }

  return state;
};


type SessionsContextProviderProps = {
  children: ReactNode;
};



const SessionsContextProvider: FC<SessionsContextProviderProps> = ({ children }) => {
  const [sessionsState, dispatch] = useReducer(sessionsReducer, {
  booked: [],
});

  const bookSession = (session: Session) => dispatch({ type: "BOOK_SESSION", session: session });
  const cancelSession = (id: Session["id"]) => dispatch({ type: "CANCEL_SESSION",  sessionId: id});
  const ctx = {
    booked: sessionsState.booked,
    bookSession, 
    cancelSession,
  }

  return <SessionsContext.Provider value={ctx}>{children}</SessionsContext.Provider>;
};

export default SessionsContextProvider;