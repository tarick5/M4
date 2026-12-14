function Header() {
  return (
    <header>
      <p>Módulo 4 · Exercício 01</p>
      <h1>React em componentes</h1>
    </header>
  );
}
function Navigation() {
  return (
    <nav>
      <a href="#home">Início</a>
      <a href="#about">Sobre</a>
    </nav>
  );
}
function Main() {
  return (
    <main>
      <h2>Primeira aplicação</h2>
      <p>
        A página está dividida em componentes Header, Navigation, Main e Footer.
      </p>
    </main>
  );
}
function Footer() {
  return <footer>Programação Web · React</footer>;
}
export default function App() {
  return (
    <>
      <Header />
      <Navigation />
      <Main />
      <Footer />
    </>
  );
}
