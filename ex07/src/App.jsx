import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
const products = [
  { id: "1", name: "Caderno", price: "4,50 €" },
  { id: "2", name: "Mochila", price: "32,00 €" },
];
function Home() {
  return (
    <section>
      <h1>Início</h1>
      <p>Aplicação de demonstração com navegação.</p>
    </section>
  );
}
function Products() {
  return (
    <section>
      <h1>Produtos</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
function Product() {
  const { id } = useParams();
  const p = products.find((item) => item.id === id);
  return p ? (
    <section>
      <h1>{p.name}</h1>
      <p>{p.price}</p>
      <Link to="/products">Voltar aos produtos</Link>
    </section>
  ) : (
    <NotFound />
  );
}
function Contact() {
  return (
    <section>
      <h1>Contacto</h1>
      <p>contacto@exemplo.pt</p>
    </section>
  );
}
function About() {
  return (
    <section>
      <h1>Sobre</h1>
      <p>Exercício de rotas React.</p>
    </section>
  );
}
function NotFound() {
  return (
    <section>
      <h1>404 — Página não encontrada</h1>
      <Link to="/">Voltar ao início</Link>
    </section>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <header>
        <p>Módulo 4 · Exercício 07</p>
        <h1>React Router</h1>
        <nav>
          <Link to="/">Início</Link>
          <Link to="/products">Produtos</Link>
          <Link to="/contact">Contacto</Link>
          <Link to="/about">Sobre</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
