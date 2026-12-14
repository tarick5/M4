const products = [
  { name: "Caderno", price: 4.5, category: "Papelaria", image: "📓" },
  { name: "Mochila", price: 32, category: "Acessórios", image: "🎒" },
  { name: "Caneta", price: 1.2, category: "Papelaria", image: "🖊️" },
];
function ProductCard({ name, price, category, image, featured = false }) {
  return (
    <article className={featured ? "product featured" : "product"}>
      <span className="image" role="img" aria-label={name}>
        {image}
      </span>
      <p>{category}</p>
      <h2>{name}</h2>
      <strong>{price.toFixed(2)} €</strong>
    </article>
  );
}
export default function App() {
  return (
    <main>
      <p>Módulo 4 · Exercício 02</p>
      <h1>ProductCard reutilizável</h1>
      <section className="grid">
        {products.map((p, i) => (
          <ProductCard key={p.name} {...p} featured={i === 0} />
        ))}
      </section>
    </main>
  );
}
