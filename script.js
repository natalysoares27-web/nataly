// Captura dos elementos do DOM
const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');

// Variável que armazena a pontuação / curtidas
let count = 0;

// Evento executado ao clicar no botão
likeBtn.addEventListener('click', () => {
    count++;
    
    // Atualiza o texto na tela
    likeCount.textContent = count;
    
    // Animação rápida de "Impacto" no número (estilo ganho de XP)
    likeCount.style.transform = 'scale(1.4)';
    likeCount.style.display = 'inline-block';
    likeCount.style.color = '#55ff55'; // Muda temporariamente para verde-limão (cor de XP)
    likeCount.style.transition = 'transform 0.1s ease, color 0.1s ease';
    
    // Retorna ao estado normal após 120 milissegundos
    setTimeout(() => {
        likeCount.style.transform = 'scale(1)';
        likeCount.style.color = '#fdb813'; // Retorna ao amarelo original
    }, 120);
});
