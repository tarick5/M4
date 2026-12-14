import { useEffect, useMemo, useState } from 'react';

const CHAVE = 'm04-notas-rapidas';
const notasExemplo = [{ id: 1, texto: 'Rever os componentes antes da próxima sessão.', fixa: true }, { id: 2, texto: 'Experimentar uma nova combinação de cores.', fixa: false }];

function obterNotas() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) ?? notasExemplo; } catch { return notasExemplo; }
}

export default function App() {
    const [notas, setNotas] = useState(obterNotas);
    const [texto, setTexto] = useState('');
    const [erro, setErro] = useState('');
    const ordenadas = useMemo(() => [...notas].sort((a, b) => Number(b.fixa) - Number(a.fixa)), [notas]);

    useEffect(() => { localStorage.setItem(CHAVE, JSON.stringify(notas)); }, [notas]);

    function adicionar(evento) {
        evento.preventDefault();
        const limpa = texto.trim();
        if (limpa.length < 3) { setErro('Escreve pelo menos 3 caracteres para criar uma nota.'); return; }
        setNotas((atuais) => [...atuais, { id: Date.now(), texto: limpa, fixa: false }]);
        setTexto(''); setErro('');
    }
    function fixar(id) { setNotas((atuais) => atuais.map((nota) => nota.id === id ? { ...nota, fixa: !nota.fixa } : nota)); }
    function remover(id) { setNotas((atuais) => atuais.filter((nota) => nota.id !== id)); }

    return <main className="pagina"><header><p className="etiqueta">MÓDULO 4 · EXERCÍCIO 05</p><h1>Notas rápidas</h1><p>Aponta ideias pequenas. As tuas notas ficam guardadas neste navegador.</p></header><section className="editor"><form onSubmit={adicionar}><label htmlFor="nota">Nova nota</label><textarea id="nota" rows="4" value={texto} onChange={(evento) => setTexto(evento.target.value)} placeholder="Escreve uma ideia, uma tarefa ou uma lembrança..." /><div><p className="erro" aria-live="polite">{erro}</p><button type="submit">Guardar nota</button></div></form></section><section className="cabecalho-lista"><h2>As tuas notas</h2><span>{notas.length} guardadas</span></section><section className="notas">{ordenadas.length ? ordenadas.map((nota) => <article className={nota.fixa ? 'nota fixa' : 'nota'} key={nota.id}><p>{nota.texto}</p><div><button type="button" onClick={() => fixar(nota.id)}>{nota.fixa ? 'Desafixar' : 'Fixar'}</button><button type="button" className="apagar" onClick={() => remover(nota.id)}>Apagar</button></div></article>) : <p className="vazio">Não tens notas. Cria a primeira acima.</p>}</section></main>;
}
