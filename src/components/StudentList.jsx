import { useCallback, useContext, useMemo } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StudentList() {
  const { filtered, students, deleteStudent, updateStudent, filter, setFilter, setEditing } = useContext(StudentContext);

  const handleEdit = useCallback((s) => setEditing(s), [setEditing]);

  return (
    <div>
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Major</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.major}</td>
              <td>
                <button onClick={() => handleEdit(s)} style={{ marginRight: 8 }}>
                  Edit
                </button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="count">Total students: {students.length}</div>
    </div>
  );
}