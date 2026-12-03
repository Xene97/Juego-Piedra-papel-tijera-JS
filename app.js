let puntosJugador = 0;
let puntosCpu = 0;

function obtenerTexto(opcion) {
  if (opcion === 'piedra') return '✊ Piedra';
  if (opcion === 'papel') return '✋ Papel';
  return '✌️ Tijera';
}

function jugar(eleccionJugador) {
  const opciones = ['piedra', 'papel', 'tijera'];
  const numeroAleatorio = Math.floor(Math.random() * 3);
  const eleccionCpu = opciones[numeroAleatorio];

  document.getElementById('eleccion-jugador').textContent = obtenerTexto(eleccionJugador);
  document.getElementById('eleccion-cpu').textContent = obtenerTexto(eleccionCpu);

  let mensaje = '';

  if (eleccionJugador === eleccionCpu) {
    mensaje = '¡Empate!';
  } else if (
    (eleccionJugador === 'piedra' && eleccionCpu === 'tijera') ||
    (eleccionJugador === 'papel' && eleccionCpu === 'piedra') ||
    (eleccionJugador === 'tijera' && eleccionCpu === 'papel')
  ) {
    puntosJugador++;
    mensaje = '¡Ganaste esta ronda!';
  } else {
    puntosCpu++;
    mensaje = 'La CPU gana esta ronda.';
  }

  document.getElementById('puntos-jugador').textContent = puntosJugador;
  document.getElementById('puntos-cpu').textContent = puntosCpu;
  document.getElementById('resultado').textContent = mensaje;
}

function reiniciar() {
  puntosJugador = 0;
  puntosCpu = 0;
  document.getElementById('puntos-jugador').textContent = 0;
  document.getElementById('puntos-cpu').textContent = 0;
  document.getElementById('eleccion-jugador').textContent = '❔';
  document.getElementById('eleccion-cpu').textContent = '❔';
  document.getElementById('resultado').textContent = 'Marcador reiniciado';
}