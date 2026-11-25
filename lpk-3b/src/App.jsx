
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  // Load data dari localStorage saat aplikasi dibuka
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(saved);
  }, []);

  // Simpan data setiap kali todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Fungsi menambahkan tugas
  const tambah = (teks) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        teks,
        selesai: false
      }
    ]);
  };

  // Fungsi menghapus tugas
  const hapus = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Fungsi mengubah status tugas
  const toggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? { ...t, selesai: !t.selesai }
          : t
      )
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List React</h1>

      <TodoForm onTambah={tambah} />

      <TodoStats todos={todos} />

      <TodoList
        todos={todos}
        onHapus={hapus}
        onToggle={toggle}
      />
    </div>
  );
}
