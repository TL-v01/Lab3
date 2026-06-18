import { useContext, useRef, useState, useEffect } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StudentForm({ inputRef }) {
  const { addStudent, updateStudent, editStudent, clearEditing } = useContext(StudentContext);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [major, setMajor] = useState("Information Technology");
  const localRef = useRef(null);

  const refToUse = inputRef || localRef;

  const handleAdd = () => {
    if (!name.trim()) return;
    addStudent({ name: name.trim(), age: Number(age) || "", major });
    setName("");
    setAge("");
    setMajor("Information Technology");
    refToUse.current?.focus();
  };

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name || "");
      setAge(editStudent.age || "");
      setMajor(editStudent.major || "Information Technology");
      refToUse.current?.focus();
    }
  }, [editStudent]);

  const handleSubmit = () => {
    if (editStudent) {
      updateStudent({ ...editStudent, name: name.trim(), age: Number(age) || "", major });
      clearEditing();
      setName("");
      setAge("");
      setMajor("Information Technology");
      refToUse.current?.focus();
      return;
    }
    handleAdd();
  };

  return (
    <div className="form-row">
      <input
        className="input"
        ref={refToUse}
        value={name}
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <input
        className="input age"
        value={age}
        placeholder="Age"
        onChange={(e) => setAge(e.target.value)}
      />
      <select className="select" value={major} onChange={(e) => setMajor(e.target.value)}>
        <option value="Information Technology">Information Technology</option>
        <option value="Business Administration">Business Administration</option>
        <option value="Marketing">Marketing</option>
        <option value="Software Engineering">Software Engineering</option>
      </select>
      <button className="btn" onClick={handleSubmit}>{editStudent ? "UPDATE" : "ADD"}</button>
      {editStudent && (
        <button className="btn" onClick={() => { clearEditing(); setName(""); setAge(""); setMajor("Information Technology"); refToUse.current?.focus(); }}>
          Cancel
        </button>
      )}
    </div>
  );
}
