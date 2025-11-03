document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvasDrawing2');
    const ctx = canvas.getContext('2d');
    const WIDTH = canvas.width;
    const HEIGHT = canvas.height;

    // Funções auxiliares (simplificadas para este desenho)
    function desenharRetangulo(x, y, width, height, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, width, height);
    }

    function desenharCirculo(x, y, radius, color) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function desenharTriangulo(x1, y1, x2, y2, x3, y3, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.fill();
    }

    // ===========================================
    // Desenho da Imagem 2 (Paisagem)
    // ===========================================

    // Fundo (Céu)
    desenharRetangulo(0, 0, WIDTH, HEIGHT, '#a2e6f4'); // Azul claro

    // Chão/Estrada (Cinza)
    desenharRetangulo(0, HEIGHT * 0.6, WIDTH, HEIGHT * 0.4, '#808080');

    // Sol (Amarelo)
    desenharCirculo(WIDTH * 0.8, HEIGHT * 0.2, 35, 'yellow');

    // Casa (Marrom com telhado laranja)
    const casaX = WIDTH / 2 - 40;
    const casaY = HEIGHT * 0.6 - 80;
    const casaWidth = 80;
    const casaHeight = 80;

    desenharRetangulo(casaX, casaY, casaWidth, casaHeight, '#8B4513'); // Corpo da casa (marrom)
    desenharTriangulo(casaX - 10, casaY, casaX + casaWidth + 10, casaY, casaX + casaWidth / 2, casaY - 50, '#E9967A'); // Telhado (laranja claro)

    // Janelas (Azul claro)
    desenharRetangulo(casaX + 15, casaY + 20, 20, 20, '#6495ED');
    desenharRetangulo(casaX + casaWidth - 35, casaY + 20, 20, 20, '#6495ED');

    // Porta (Marrom escuro)
    desenharRetangulo(casaX + casaWidth / 2 - 15, casaY + 40, 30, 40, '#A0522D');

    // Árvores (Verdes e Marrons)
    function desenharArvore(x, y) {
        desenharRetangulo(x - 5, y, 10, 40, '#8B4513'); // Tronco
        desenharCirculo(x, y - 20, 20, '#228B22'); // Folhagem
    }

    desenharArvore(WIDTH * 0.25, HEIGHT * 0.6 - 40);
    desenharArvore(WIDTH * 0.75, HEIGHT * 0.6 - 40);

    // Rio/Cachoeira (Azul)
    ctx.fillStyle = '#4169E1'; // Azul Royal
    ctx.beginPath();
    ctx.moveTo(0, HEIGHT * 0.6); // Começa na borda esquerda, no nível do chão
    ctx.lineTo(0, HEIGHT);     // Vai até o canto inferior esquerdo
    ctx.lineTo(WIDTH * 0.3, HEIGHT); // Avance um pouco
    ctx.lineTo(WIDTH * 0.3, HEIGHT * 0.7); // Suba um pouco
    ctx.lineTo(WIDTH * 0.15, HEIGHT * 0.7); // Retorne um pouco para fazer a curva
    ctx.lineTo(WIDTH * 0.15, HEIGHT * 0.5); // Suba para formar a cachoeira
    ctx.lineTo(0, HEIGHT * 0.5); // Retorne à borda esquerda
    ctx.closePath();
    ctx.fill();
});