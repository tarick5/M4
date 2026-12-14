import { useMemo, useState } from 'react';

const livros = [
    { id: 1, titulo: 'A cidade e as estrelas', autor: 'Arthur C. Clarke', genero: 'Ficção científica', cor: '#355c7d' },
    { id: 2, titulo: 'O nome da rosa', autor: 'Umberto Eco', genero: 'Mistério', cor: '#c06c84' },
    { id: 3, titulo: 'Sapiens', autor: 'Yuval Noah Harari', genero: 'História', cor: '#f08a5d' },
    { id: 4, titulo: 'Design do dia a dia', autor: 'Don Norman', genero: 'Tecnologia', cor: '#6c5b7b' },
    { id: 5, titulo: 'Ensaio sobre a cegueira', autor: 'José Saramago', genero: 'Literatura', cor: '#99b898' },
    { id: 6, titulo: 'Clean Code', autor: 'Robert C. Martin', genero: 'Tecnologia', cor: '#4d8076' }
];
const generos = ['Todos', ...new Set(livros.map((livro) => livro.genero))];

function CartaoLivro({ livro, favorito, aoAlternar }) {
    return <article className="livro"><div className="capa" style={{ background: livro.cor }}><span>{livro.genero}</span><strong>{livro.titulo}</strong></div><div className="info"><h2>{livro.titulo}</h2><p>{livro.autor}</p><button type="button" className={favorito ? 'favorito ativo' : 'favorito'} onClick={() => aoAlternar(livro.id)} aria-pressed={favorito}>{favorito ? '★ Guardado' : '☆ Guardar'}</button></div></article>;
}

export default function App() {
    const [pesquisa, setPesquisa] = useState('');
    const [genero, setGenero] = useState('Todos');
    const [favoritos, setFavoritos] = useState([]);
    const visiveis = useMemo(() => livros.filter((livro) => (genero === 'Todos' || livro.genero === genero) && `${livro.titulo} ${livro.autor}`.toLocaleLowerCase('pt-PT').includes(pesquisa.toLocaleLowerCase('pt-PT'))), [genero, pesquisa]);
    function alternarFavorito(id) { setFavoritos((atuais) => atuais.includes(id) ? atuais.filter((atual) => atual !== id) : [...atuais, id]); }
    return <main className="pagina"><header><p className="etiqueta">MÓDULO 4 · EXERCÍCIO 04</p><h1>Estante pessoal</h1><p>Explora títulos, filtra por tema e guarda os que queres ler.</p></header><section className="controlos"><label htmlFor="pesquisa">Pesquisar<input id="pesquisa" value={pesquisa} onChange={(evento) => setPesquisa(evento.target.value)} placeholder="Título ou autor" /></label><div className="filtros">{generos.map((opcao) => <button type="button" onClick={() => setGenero(opcao)} className={genero === opcao ? 'ativo' : ''} key={opcao}>{opcao}</button>)}</div></section><p className="contador">{visiveis.length} {visiveis.length === 1 ? 'livro encontrado' : 'livros encontrados'} · {favoritos.length} guardados</p><section className="grelha">{visiveis.map((livro) => <CartaoLivro key={livro.id} livro={livro} favorito={favoritos.includes(livro.id)} aoAlternar={alternarFavorito} />)}</section></main>;
}
