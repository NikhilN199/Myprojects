"use client";
import { dummytodos } from "./data";
import { useState } from "react";
import styles from "./page.module.css";

export default function ToodoPage() {
  const [todos, setTodos] = useState([...dummytodos]);
  const [task, setTask] = useState("");

  function addTodo(event) {
    event.preventDefault();

    const trimmedTask = task.trim();
    if (!trimmedTask) {
      return;
    }

    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: Date.now(),
        text: trimmedTask,
        completed: false,
      },
    ]);
    setTask("");
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <div className={styles.heading}>
          <p>Plan your day</p>
          <h1>Todo List</h1>
        </div>

        <form className={styles.form} onSubmit={addTodo}>
          <input
            aria-label="Todo task"
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Add a new task"
          />
          <button type="submit">Add</button>
        </form>

        {todos.length === 0 ? (
          <p className={styles.empty}>No todos yet. Add one to get started.</p>
        ) : (
          <ul className={styles.list}>
            {todos.map((todo) => (
              <li
                className={`${styles.item} ${
                  todo.completed ? styles.completed : ""
                }`}
                key={todo.id}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <a href={`/Toodo/${todo.id}`} >{todo.text}</a>
                </label>
                <button type="button" onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
