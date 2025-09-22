import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>To-do List</h2>
      <input
        type="text"
        placeholder="Nhập công việc"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Thêm
      </button>

      <ul>
        {todos.map((item, index) => (
          <li key={index} style={{ marginTop: "8px" }}>
            {item}{" "}
            <button onClick={() => handleDelete(index)} style={{ marginLeft: "10px" }}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
