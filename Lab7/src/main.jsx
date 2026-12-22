import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
const initial = [
  { id: 1, name: "Изучить компоненты React", done: true },
  { id: 2, name: "Добавить фильтры задач", done: false },
  { id: 3, name: "Проверить доступность", done: false },
];
function Task({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false),
    [name, setName] = useState(task.name);
  const input = useRef(),
    edit = useRef();
  useEffect(() => {
    if (editing) input.current?.focus();
  }, [editing]);
  function finish() {
    setEditing(false);
    setTimeout(() => edit.current?.focus(), 0);
  }
  return (
    <li className="task">
      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) {
              onEdit(task.id, name.trim());
              finish();
            }
          }}
        >
          <label>
            Новое название
            <input ref={input} value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <div className="row">
            <button>Сохранить</button>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setName(task.name);
                finish();
              }}
            >
              Отмена
            </button>
          </div>
        </form>
      ) : (
        <div className="row">
          <label style={{ flex: 1, textDecoration: task.done ? "line-through" : "none" }}>
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />{" "}
            {task.name}
          </label>
          <button
            ref={edit}
            className="secondary"
            onClick={() => {
              setName(task.name);
              setEditing(true);
            }}
            aria-label={"Изменить " + task.name}
          >
            Изменить
          </button>
          <button
            className="danger"
            onClick={() => onDelete(task.id)}
            aria-label={"Удалить " + task.name}
          >
            Удалить
          </button>
        </div>
      )}
    </li>
  );
}
function App() {
  const [tasks, setTasks] = useState(initial),
    [name, setName] = useState(""),
    [filter, setFilter] = useState("Все");
  const formInput = useRef();
  const visible = tasks.filter(
    (t) => filter === "Все" || (filter === "Активные" ? !t.done : t.done),
  );
  return (
    <main>
      <h1>Список задач</h1>

      <form
        className="new-task"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          setTasks((t) => [...t, { id: crypto.randomUUID(), name: name.trim(), done: false }]);
          setName("");
          formInput.current?.focus();
        }}
      >
        <label>
          Новая задача
          <input
            ref={formInput}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, прочитать лекцию"
            required
          />
        </label>
        <button>Добавить</button>
      </form>
      <div className="row" role="group" aria-label="Фильтры">
        {["Все", "Активные", "Завершённые"].map((f) => (
          <button
            key={f}
            className={filter === f ? "" : "secondary"}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <h2 aria-live="polite" style={{ marginTop: 20 }}>
        {visible.length} из {tasks.length} задач
      </h2>
      <ul className="task-list">
        {visible.map((task) => (
          <Task
            key={task.id}
            task={task}
            onToggle={(id) =>
              setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
            }
            onDelete={(id) => {
              setTasks((ts) => ts.filter((t) => t.id !== id));
              formInput.current?.focus();
            }}
            onEdit={(id, name) =>
              setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, name } : t)))
            }
          />
        ))}
      </ul>
      {!visible.length && <p>Нет задач в этой категории.</p>}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
