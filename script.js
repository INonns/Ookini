function calcularPrecio(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}

function puedoReservar(tazasDisponibles) {
    return tazasDisponibles > 0;
}

const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", () => {
    const tazasActuales = Number(contadorTazas.textContent);

    if (puedoReservar(tazasActuales)) {
        contadorTazas.textContent = tazasActuales - 1;
        console.log("Reserva registrada")
    } else {
        botonReservar.textContent = "Sin Cupos"
        botonReservar.disabled = true;
        console.log("No hay cupos disponibles")
    }
});