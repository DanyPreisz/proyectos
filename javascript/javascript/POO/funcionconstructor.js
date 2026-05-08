// Definimos la función constructor
function Jugador(nombre, puntaje) {
    this.nombre = nombre;
    this.puntaje = puntaje;
    this.mostrarInfo = function() {
        console.log(`Jugador: ${this.nombre}, Puntaje: ${this.puntaje}`);
    };
}

// Creamos instancias (objetos) usando new
let jugador1 = new Jugador("Ana", 100);
let jugador2 = new Jugador("Carlos", 85);

// Usamos el método mostrarInfo
jugador1.mostrarInfo();  // Jugador: Ana, Puntaje: 100
jugador2.mostrarInfo();  // Jugador: Carlos, Puntaje: 85