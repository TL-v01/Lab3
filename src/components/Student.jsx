export default function Student({ student, onToggle, onDelete }) {
  return (
    <tr>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.age}</td>
      <td>{student.major}</td>
      <td>
        <button onClick={() => onToggle?.(student.id)} style={{ marginRight: 8 }}>Toggle</button>
        <button onClick={() => onDelete?.(student.id)}>Delete</button>
      </td>
    </tr>
  );
}

