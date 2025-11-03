document.addEventListener('DOMContentLoaded', () => {

    const numeroSecreto = Math.floor(Math.random() * 100);

    const guessInput = document.getElementById('guessInput');
    const guessButton = document.getElementById('guessButton');
    const message = document.getElementById('message');
    const gameContainer = document.getElementById('game-container');

    guessButton.addEventListener('click', checarPalpite);

    function checarPalpite() {
        const palpite = parseInt(guessInput.value);

        if (isNaN(palpite) || palpite < 0 || palpite > 99) {
            message.textContent = 'Por favor, digite um número válido entre 0 e 99.';
            return;
        }
        
        gameContainer.style.setProperty('background-color', 'white');

        if (palpite === numeroSecreto) {
            message.textContent = `Parabéns! Você acertou! O número era ${numeroSecreto}.`;
            message.style.color = 'green';
            
            gameContainer.style.setProperty('background-color', 'lightgreen');
            
            guessInput.disabled = true;
            guessButton.disabled = true;
            
        } else if (palpite < numeroSecreto) {
            message.textContent = 'Muito baixo! Tente um número maior.';
            message.style.color = 'red';
            
            gameContainer.style.setProperty('background-color', '#ffcccc'); 

        } else {
            message.textContent = 'Muito alto! Tente um número menor.';
            message.style.color = 'red';
            
            gameContainer.style.setProperty('background-color', '#ffcccc'); 
        }
        
        guessInput.value = '';
        guessInput.focus();
    }
});