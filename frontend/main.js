const API = "http://localhost:3000/api/gastos";

const formulario = document.getElementById("formGasto");
const listaGastos = document.getElementById("listaGastos");
const total = document.getElementById("total");
async function obtenerGastos() {

    const respuesta = await fetch(API);

    const gastos = await respuesta.json();

    mostrarGastos(gastos);

}
obtenerGastos();
function mostrarGastos(gastos) {

    listaGastos.innerHTML = "";

    let totalGastado = 0;

    gastos.forEach(gasto => {

        totalGastado += Number(gasto.monto);

        listaGastos.innerHTML += `
            <div class="gasto">

                <div class="gasto-info">
                    <strong>${gasto.nombre}</strong>
                    <span>${gasto.categoria}</span>
                    <span>${formatearMoneda(gasto.monto)}</span>
                    <span>${formatearFecha(gasto.fecha)}</span>
                </div>

                <button class="eliminar"
                        onclick="eliminarGasto(${gasto.id_gasto})">
                    Eliminar
                </button>

            </div>
        `;
    });

    total.textContent = `Total gastado: ${formatearMoneda(totalGastado)}`;

}
function formatearFecha(fecha) {

    const nuevaFecha = new Date(fecha);

    return nuevaFecha.toLocaleDateString('es-AR');

}
function formatearMoneda(monto) {

    return Number(monto).toLocaleString('es-AR', {
        style: 'currency',
        currency: 'ARS'
    });

}
formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const gasto = {
        nombre: document.getElementById("nombre").value,
        monto: document.getElementById("monto").value,
        categoria: document.getElementById("categoria").value,
        fecha: document.getElementById("fecha").value
    };

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(gasto)
    });

    formulario.reset();

    obtenerGastos();
});
async function eliminarGasto(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    obtenerGastos();
}
obtenerGastos();