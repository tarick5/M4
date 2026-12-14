import { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState(["Ler enunciado"]);
  const [task, setTask] = useState("");
  function add(e) {
    e.preventDefault();
    const clean = task.trim();
    if (clean) {
      setTasks((current) => [...current, clean]);
      setTask("");
    }
  }
  return (
    <main>
      <p>Módulo 4 · Exercício 04</p>
      <h1>Estado e eventos</h1>
      <section className="product">
        <h2>Contador: {count}</h2>
        <button onClick={() => setCount((c) => c - 1)}>−</button>{" "}
        <button onClick={() => setCount((c) => c + 1)}>+</button>{" "}
        <button onClick={() => setCount(0)}>Repor</button>
      </section>
      <section>
        <h2>Lista dinâmica</h2>
        <form onSubmit={add}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            aria-label="Nova tarefa"
            placeholder="Nova tarefa"
          />
          <button>Adicionar</button>
        </form>
        <ul>
          {tasks.map((item, i) => (
            <li key={`${item}-${i}`}>
              {item}{" "}
              <button
                onClick={() =>
                  setTasks((xs) => xs.filter((_, index) => index !== i))
                }
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
