import { createContext, useCallback, useEffect, useMemo, useReducer } from "react";

export const StudentContext = createContext();

const initialState = {
  students: [],
  filter: "all",
  edit: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return { ...state, students: action.payload || [] };
    case "ADD":
      return { ...state, students: [...state.students, action.payload] };
    case "UPDATE":
      return {
        ...state,
        students: state.students.map((s) => (s.id === action.payload.id ? action.payload : s)),
      };
    case "DELETE":
      return { ...state, students: state.students.filter((s) => s.id !== action.payload) };
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "SET_EDIT":
      return { ...state, edit: action.payload };
    case "CLEAR_EDIT":
      return { ...state, edit: null };
    default:
      return state;
  }
}

export function StudentProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  
  useEffect(() => {
    try {
      const raw = localStorage.getItem("students") || localStorage.getItem("student");
      if (raw) {
        const parsed = JSON.parse(raw);
        
        const normalizeMajor = (m) => {
          if (!m) return "Information Technology";
          const mm = String(m).toLowerCase();
          if (mm === "it" || mm === "information" || mm === "information technology") return "Information Technology";
          if (mm === "ba" || mm === "business administration") return "Business Administration";
          if (mm === "market" || mm === "marketing") return "Marketing";
          if (mm === "se" || mm === "software engineering") return "Software Engineering";
          return m;
        };
        const normalized = Array.isArray(parsed)
          ? parsed.map((s) => ({ ...s, major: normalizeMajor(s.major) }))
          : parsed;
        dispatch({ type: "INIT", payload: normalized });
      }
    } catch (e) {
      
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(state.students));
  }, [state.students]);

  const addStudent = useCallback((student) => {
    const newStudent = { id: Date.now(), ...student };
    dispatch({ type: "ADD", payload: newStudent });
  }, []);

  const updateStudent = useCallback((student) => {
    dispatch({ type: "UPDATE", payload: student });
  }, []);

  const deleteStudent = useCallback((id) => {
    dispatch({ type: "DELETE", payload: id });
  }, []);

  const setEditing = useCallback((student) => {
    dispatch({ type: "SET_EDIT", payload: student });
  }, []);

  const clearEditing = useCallback(() => {
    dispatch({ type: "CLEAR_EDIT" });
  }, []);

  const setFilter = useCallback((value) => {
    dispatch({ type: "SET_FILTER", payload: value });
  }, []);

  const filtered = useMemo(() => {
    if (state.filter === "all") return state.students;
    return state.students.filter((s) => s.major === state.filter);
  }, [state.students, state.filter]);

  return (
    <StudentContext.Provider
      value={{
        students: state.students,
        filtered,
        filter: state.filter,
        editStudent: state.edit,
        addStudent,
        updateStudent,
        deleteStudent,
        setFilter,
        setEditing,
        clearEditing,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
