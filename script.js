// CONFIGURACIÓN: PEGA TU URL DE GOOGLE AQUÍ
const URL_GOOGLE_SCRIPT = "TU_URL_AQUI"; 

const form = document.getElementById('ventaForm');
const comboProducto = document.getElementById('producto');
const comboDelivery = document.getElementById('delivery');
const txtAdelanto = document.getElementById('adelanto');
const lblMontoFinal = document.getElementById('montoFinal');
const contenedorDinamico = document.getElementById('detallesDinamicos');
const btnEnviar = document.getElementById('btnEnviar');

function generarCamposDinamicos() {
    const cantidad = parseInt(comboProducto.options[comboProducto.selectedIndex].getAttribute('data-cantidad'));
    contenedorDinamico.innerHTML = ''; 
    
    for (let i = 1; i <= cantidad; i++) {
        const div = document.createElement('div');
        div.className = "animate-fade-in grid grid-cols-2 gap-4 p-4 border rounded-lg bg-gray-50/50";
        div.innerHTML = `
            <div>
                <label class="block text-xs font-bold text-gray-500 uppercase">Faja #${i} - Talla</label>
                <select class="talla-item w-full p-2 mt-1 border rounded shadow-sm">
                    <option>S</option><option>M</option><option>L</option>
                    <option>XL</option><option>XXL</option>
                </select>
            </div>
            <div>
                <label class="block text-xs font-bold text-gray-500 uppercase">Faja #${i} - Color</label>
                <select class="color-item w-full p-2 mt-1 border rounded shadow-sm">
                    <option>Beige (Piel)</option>
                    <option>Negro</option>
                </select>
            </div>
        `;
        contenedorDinamico.appendChild(div);
    }
    calcularTotal();
}

function calcularTotal() {
    const precioCombo = parseFloat(comboProducto.value);
    const costoDelivery = parseFloat(comboDelivery.value);
    const montoAdelanto = parseFloat(txtAdelanto.value) || 0;
    const totalPendiente = (precioCombo + costoDelivery) - montoAdelanto;
    lblMontoFinal.innerText = totalPendiente.toFixed(2);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    btnEnviar.disabled = true;
    btnEnviar.innerText = "REGISTRANDO...";

    const tallasElegidas = Array.from(document.querySelectorAll('.talla-item')).map(s => s.value).join(', ');
    const coloresElegidos = Array.from(document.querySelectorAll('.color-item')).map(s => s.value).join(', ');

    const datosVenta = {
        cliente: document.getElementById('cliente').value,
        numero: document.getElementById('numero').value,
        departamento: document.getElementById('departamento').value,
        direccion: document.getElementById('direccion').value,
        pack: comboProducto.options[comboProducto.selectedIndex].text,
        talla: tallasElegidas,
        color: coloresElegidos,
        saldoPendiente: lblMontoFinal.innerText,
        pagoMetodo: document.getElementById('metodoPago').value,
        fechaEntrega: document.getElementById('fechaEntrega').value
    };

    fetch(URL_GOOGLE_SCRIPT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosVenta)
    })
    .then(() => {
        alert("✅ Venta registrada correctamente.");
        form.reset();
        generarCamposDinamicos();
    })
    .catch(err => alert("❌ Error al guardar datos."))
    .finally(() => {
        btnEnviar.disabled = false;
        btnEnviar.innerText = "REGISTRAR VENTA";
    });
});

document.addEventListener('DOMContentLoaded', () => {
    generarCamposDinamicos();
    document.getElementById('fechaEntrega').value = new Date().toISOString().split('T')[0];
});