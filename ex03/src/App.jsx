const products = [
  { name: "Caderno", price: 4.5, category: "Papelaria" },
  { name: "Mochila", price: 32, category: "Acessórios" },
  { name: "Garrafa", price: 12, category: "Acessórios" },
];
function Header() {
  return (
    <header>
      <p>Módulo 4 · Exercício 03</p>
      <h1>Loja simples</h1>
    </header>
  );
}
function ProductCard({ product }) {
  return (
    <article className="product">
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <strong>{product.price.toFixed(2)} €</strong>
    </article>
  );
}
function ProductList({ items }) {
  return (
    <section className="grid">
      {items.map((product) => (
        <ProductCard key={product.name} product={product} />
      ))}
    </section>
  );
}
function Footer() {
  return <footer>{products.length} produtos · Programação Web</footer>;
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <h2>Catálogo</h2>
        <ProductList items={products} />
      </main>
      <Footer />
    </>
  );
}
