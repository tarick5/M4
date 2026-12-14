import { useMemo, useState } from 'react';

const conversoes = {
    comprimento: { titulo: 'Comprimento', origem: 'Quilómetros', destino: 'Milhas', converter: (valor) => valor * 0.621371 },
    massa: { titulo: 'Massa', origem: 'Quilogramas', destino: 'Libras', converter: (valor) => valor * 2.20462 },
    temperatura: { titulo: 'Temperatura', origem: 'Celsius', destino: 'Fahrenheit', converter: (valor) => (valor * 9) / 5 + 32 }
};

export default function App() {
    const [tipo, setTipo] = useState('comprimento');
    const [valor, setValor] = useState('10');
    const configuracao = conversoes[tipo];
    const resultado = useMemo(() => {
        const numero = Number(valor.replace(',', '.'));
        return Number.isFinite(numero) ? configuracao.converter(numero) : null;
    }, [valor, configuracao]);

    return <main className="pagina"><p className="etiqueta">MÓDULO 4 · EXERCÍCIO 03</p><header><h1>Conversor rápido</h1><p>Altera o tipo de conversão e o resultado atualiza imediatamente.</p></header><section className="cartao"><div className="opcoes" role="group" aria-label="Tipo de conversão">{Object.entries(conversoes).map(([chave, opcao]) => <button type="button" className={tipo === chave ? 'ativo' : ''} onClick={() => setTipo(chave)} key={chave}>{opcao.titulo}</button>)}</div><div className="conversor"><label htmlFor="valor">Valor em {configuracao.origem}<input id="valor" value={valor} onChange={(evento) => setValor(evento.target.value)} inputMode="decimal" /></label><div className="seta" aria-hidden="true">→</div><div className="resultado"><span>Em {configuracao.destino}</span><strong>{resultado === null ? '—' : resultado.toLocaleString('pt-PT', { maximumFractionDigits: 2 })}</strong></div></div><p className="nota">1 {configuracao.origem.toLowerCase()} corresponde a {configuracao.converter(1).toLocaleString('pt-PT', { maximumFractionDigits: 4 })} {configuracao.destino.toLowerCase()}.</p></section></main>;
}
