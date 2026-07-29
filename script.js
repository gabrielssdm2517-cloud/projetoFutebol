document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.getElementById('titulo-animado');
    if (!titulo) return;

    const textoOriginal = titulo.innerText;
    titulo.innerHTML = ''; // Limpa o texto original

    // Separa cada letra em um span individual
    const spans = textoOriginal.split('').map((char) => {
        const span = document.createElement('span');
        span.innerText = char === ' ' ? '\u00A0' : char; // Preserva espaços
        span.classList.add('letra');
        titulo.appendChild(span);
        return span;
    });

    function executarAnimacao() {
        // 1. Entrada: TODAS as letras entram juntas girando
        spans.forEach((span) => {
            span.classList.remove('sair');
            span.classList.add('entrar');
        });

        // Duração da animação de entrada (800ms) + 3 segundos de pausa
        const tempoEsperaPausa = 800 + 3000;

        // 2. Saída: Aguarda a pausa e faz as letras saírem LETRA POR LETRA
        setTimeout(() => {
            // Reverte o array para que a saída em fila comece da direita
            const spansInvertidos = [...spans].reverse();

            spansInvertidos.forEach((span, index) => {
                setTimeout(() => {
                    span.classList.remove('entrar');
                    span.classList.add('sair');
                }, index * 100); // Atraso de 100ms entre cada letra
            });

        }, tempoEsperaPausa);
    }

    // Executa a primeira vez ao carregar a página
    executarAnimacao();

    // Repete todo o ciclo a cada 5 segundos
    setInterval(executarAnimacao, 5000);
});