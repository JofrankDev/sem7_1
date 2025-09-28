const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const teclas = {};
const sonidoChoque = new Audio("boing.mp3");
const sonidoSalto = new Audio("jump.mp3");
// Jugador (representado como un rectángulo)
const jugador = {
    x: 100,
    y: 300,
    width: 50,
    height: 50,
    color: '#007bff',
    vy: 0,
    gravedad: 0.5,
    fuerzaSalto: -10,
    enElSuelo: true,
    vx: 5
};

// Suelo
const sueloY = 350;

// Escuchar teclas
document.addEventListener('keydown', (e) => {
    teclas[e.key] = true;
    if (e.code === 'Space' && jugador.enElSuelo) {
        jugador.vy = jugador.fuerzaSalto;
        jugador.enElSuelo = false;
        sonidoSalto.currentTime = 0; // reinicia el audio si ya estaba sonando
        sonidoSalto.play();
    }
});


document.addEventListener('keyup', (e) => {
    teclas[e.key] = false;
});
function actualizar() {
    
    if (teclas["a"]) jugador.x -= jugador.vx;
    if (teclas["d"]) jugador.x += jugador.vx;
    // Aplicar gravedad
    jugador.vy += jugador.gravedad;
    jugador.y += jugador.vy;
    

    // Verificar si toca el suelo
    if (jugador.y + jugador.height >= sueloY) {
        jugador.y = sueloY - jugador.height;
        jugador.vy = 0;

        if(jugador.enElSuelo == false){
            sonidoChoque.currentTime = 0; // reinicia el audio si ya estaba sonando
            sonidoChoque.play();
        }
        jugador.enElSuelo = true;
       
    }
}

function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar suelo
    ctx.fillStyle = '#888';
    ctx.fillRect(0, sueloY, canvas.width, canvas.height - sueloY);

    // Dibujar jugador
    ctx.fillStyle = jugador.color;
    ctx.fillRect(jugador.x, jugador.y, jugador.width, jugador.height);
}

function loop() {
    actualizar();
    dibujar();
    requestAnimationFrame(loop);
}

loop();