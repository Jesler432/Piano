const tilesArea = document.getElementById('tiles-area');
const scoreDisplay = document.getElementById('score-display');
const pianoSound = document.getElementById('piano-sound');

let score = 0;
let isGameOver = false;
let tileSpeed = 2; // Velocidad inicial de movimiento (en píxeles por frame)
let tileGenerationInterval;

// Función principal para generar una nueva baldosa negra
function createNewTile() {
    if (isGameOver) return;

    const newTile = document.createElement('div');
    newTile.classList.add('tile');
    
    // Generar la columna (0, 1, 2, o 3)
    const column = Math.floor(Math.random() * 4); 
    
    // Posicionar en la parte superior, 100% * la columna
    newTile.style.left = `${column * 25}%`; 
    newTile.style.top = '-20vh'; // Empieza fuera de la vista
    
    tilesArea.appendChild(newTile);

    // Añadir listener para el toque (móvil) o clic (escritorio)
    newTile.addEventListener('touchstart', handleTileTap, { once: true });
    newTile.addEventListener('click', handleTileTap, { once: true });
}

// Lógica al tocar una baldosa
function handleTileTap(event) {
    if (isGameOver) return;

    const tile = event.currentTarget;
    
    // Reproducir sonido
    pianoSound.currentTime = 0; // Para permitir clics rápidos
    pianoSound.play();

    // Eliminar la baldosa y aumentar puntuación
    tile.removeEventListener('touchstart', handleTileTap);
    tile.removeEventListener('click', handleTileTap);
    tile.parentNode.removeChild(tile);
    score++;
    scoreDisplay.textContent = `Puntuación: ${score}`;
    
    // Aumentar la velocidad cada 10 puntos (opcional)
    if (score % 10 === 0) {
        tileSpeed += 0.5;
        // Podrías ajustar también el intervalo de generación si es necesario
    }

    event.stopPropagation(); // Previene que el toque afecte a otros elementos
}

// Bucle de animación para mover las baldosas
function gameLoop() {
    if (isGameOver) return;

    const tiles = document.querySelectorAll('.tile');
    let lost = false;

    tiles.forEach(tile => {
        // Mover hacia abajo
        let currentTop = parseFloat(tile.style.top);
        tile.style.top = `${currentTop + tileSpeed}px`; // Ajusta la unidad a 'px' o 'vh'
        
        // Comprobar si ha pasado el límite de la pantalla (fallo)
        if (currentTop > tilesArea.clientHeight - 50) { 
            lost = true;
        }
    });

    if (lost) {
        endGame();
        return;
    }

    // Usar requestAnimationFrame para un movimiento suave
    requestAnimationFrame(gameLoop);
}

// Lógica de fin de juego
function endGame() {
    isGameOver = true;
    clearInterval(tileGenerationInterval);
    tilesArea.style.backgroundColor = 'red';
    alert(`¡Juego Terminado! Tu puntuación final es: ${score}`);
}

// Iniciar el juego
function startGame() {
    // Generar baldosas cada 1.5 segundos
    tileGenerationInterval = setInterval(createNewTile, 1500); 
    
    // Iniciar el movimiento
    gameLoop(); 
    
    // Manejar el fallo al tocar el área equivocada (fondo blanco)
    tilesArea.addEventListener('click', (event) => {
        if (event.target.id === 'tiles-area') {
            endGame();
        }
    });

    tilesArea.addEventListener('touchstart', (event) => {
        if (event.target.id === 'tiles-area') {
            endGame();
        }
    });
}

// Llama a startGame para comenzar el juego
startGame();