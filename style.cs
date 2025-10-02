body {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    background-color: #eee;
    font-family: sans-serif;
    /* Evita el zoom/scroll no deseado en móviles */
    touch-action: manipulation; 
}

#game-container {
    width: 100%;
    max-width: 400px; /* Limita el ancho en pantallas grandes */
    height: 90vh;
    overflow: hidden;
    position: relative;
    border: 5px solid black;
    background-color: white;
}

#tiles-area {
    width: 100%;
    height: 100%;
    position: relative;
}

.tile {
    position: absolute;
    width: 25%; /* Crea 4 columnas iguales */
    height: 20vh; /* Altura de la baldosa basada en el viewport */
    background-color: black;
    cursor: pointer;
    box-sizing: border-box;
    border: 1px solid #333;
    /* Transición suave para el movimiento, configurada en JS */
}

/* Las baldosas blancas son el fondo, pero podrías tener elementos para ellas */

#score-display {
    position: absolute;
    top: 10px;
    left: 10px;
    font-size: 1.5em;
    color: #333;
    z-index: 10;
}