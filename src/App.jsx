import { useEffect, useRef, useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import { StudentProvider } from "./context/StudentContext";
import "./App.css";
import { FaMoon, FaSun } from "react-icons/fa";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    document.title = `student management`;
  }, []);
  return (
    <ThemeContext.Provider value={{ darkMode }}>
      <StudentProvider>
      <h1>Student Mngement</h1>
      <div className={`app-container ${darkMode ? "dark" : "light"}`}>
        
        <button className="toggle-btn" onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? (
            <>
              <FaSun size={18} />
              Light Mode
            </>
          ) : (
            <>
              <FaMoon size={18} />
              Dark Mode
            </>
          )}
        </button>
        <h3>Add Student</h3>
        <StudentForm inputRef={inputRef} />
        <StudentList />
      </div>
      </StudentProvider>
    </ThemeContext.Provider>
  );
}
export default App;
