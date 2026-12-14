import { useEffect, useState } from "react";
export default function App() {
  const [status, setStatus] = useState("loading");
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error(`Pedido falhou (${response.status})`);
        setPosts(await response.json());
        setStatus("success");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setStatus("error");
        }
      }
    }
    load();
    return () => controller.abort();
  }, []);
  return (
    <main>
      <p>Módulo 4 · Exercício 06</p>
      <h1>Publicações da API</h1>
      {status === "loading" && <p role="status">A carregar…</p>}
      {status === "error" && <p role="alert">Erro: {error}</p>}
      {status === "success" && (
        <section className="grid">
          {posts.map((post) => (
            <article className="product" key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
