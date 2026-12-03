// Arreglo con 4 objetos, uno por cada viaje
var viajes = [
  { nombre: "Cancún", precio: 8500, duracion: "5 días", info: "Playas de arena blanca y mar turquesa." },
  { nombre: "Oaxaca", precio: 5200, duracion: "4 días", info: "Gastronomía, mercados y Monte Albán." },
  { nombre: "Los Cabos", precio: 9800, duracion: "5 días", info: "Desierto, mar y paseo al Arco." },
  { nombre: "Chiapas", precio: 6900, duracion: "6 días", info: "Cascadas, selva y la zona de Palenque." }
];

var lista = document.getElementById("lista");
var detalle = document.getElementById("detalle");

// Muestra la información del viaje elegido
function mostrarViaje(posicion) {
  var viaje = viajes[posicion];
  detalle.innerHTML =
    "<h2>Viaje elegido: " + viaje.nombre + "</h2>" +
    "<p>" + viaje.info + "</p>" +
    "<p>Duración: " + viaje.duracion + "</p>" +
    "<p>Precio: $" + viaje.precio + " MXN</p>";
  detalle.scrollIntoView({ behavior: "smooth" });
}

// Crea la tarjeta de un viaje con su botón
function crearTarjeta(posicion) {
  var viaje = viajes[posicion];
  var tarjeta = document.createElement("article");
  tarjeta.innerHTML =
    "<h3>" + viaje.nombre + "</h3>" +
    "<p>$" + viaje.precio + " MXN</p>";

  var boton = document.createElement("button");
  boton.textContent = "Agendar viaje";
  boton.addEventListener("click", function () {
    mostrarViaje(posicion);
  });

  tarjeta.appendChild(boton);
  lista.appendChild(tarjeta);
}

// Recorre el arreglo y crea las 4 tarjetas
for (var i = 0; i < viajes.length; i++) {
  crearTarjeta(i);
}
