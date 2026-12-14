import { useEffect, useMemo, useState } from 'react';

const DURACAO_INICIAL = 25 * 60;

function formatarTempo(totalSegundos) {
    const minutos = Math.floor(totalSegundos / 60).toString().padStart(2, '0');
    const segundos = (totalSegundos % 60).toString().padStart(2, '0');
    return `${minutos}:${segundos}`;
}

export default function App() {
    const [segundos, setSegundos] = useState(DURACAO_INICIAL);
    const [ativo, setAtivo] = useState(false);
    const [sessoes, setSessoes] = useState(0);

    useEffect(() => {
        if (!ativo) return undefined;
        const intervalo = window.setInterval(() => {
            setSegundos((atual) => {
                if (atual <= 1) {
                    window.clearInterval(intervalo);
                    setAtivo(false);
                    setSessoes((quantidade) => quantidade + 1);
                    return DURACAO_INICIAL;
                }
                return atual - 1;
            });
        }, 1000);

        return () => window.clearInterval(intervalo);
    }, [ativo]);

    const percentagem = useMemo(() => Math.round(((DURACAO_INICIAL - segundos) / DURACAO_INICIAL) * 100), [segundos]);

    function repor() {
        setAtivo(false);
        setSegundos(DURACAO_INICIAL);
    }

    return <main className="pagina">
        <p className="etiqueta">MÓDULO 4 · EXERCÍCIO 02</p>
        <section className="cartao">
            <p className="olho">SESSÃO DE FOCO</p>
            <h1>StudyPulse</h1>
            <p className="descricao">Reserva 25 minutos para uma tarefa importante e acompanha as tuas sessões concluídas.</p>
            <div className="anel" style={{ '--progresso': `${percentagem * 3.6}deg` }} aria-label={`${percentagem}% da sessão concluída`}>
                <strong>{formatarTempo(segundos)}</strong><span>restantes</span>
            </div>
            <div className="acoes">
                <button type="button" className="principal" onClick={() => setAtivo((estado) => !estado)}>{ativo ? 'Pausar' : 'Começar'}</button>
                <button type="button" className="secundario" onClick={repor}>Repor</button>
            </div>
            <p className="resumo"><strong>{sessoes}</strong> {sessoes === 1 ? 'sessão concluída' : 'sessões concluídas'} hoje</p>
        </section>
    </main>;
}
