
function guardarContacto() {
    // Captura de datos
    const nombre = document.getElementById('contactName').value;
    const cbu = document.getElementById('contactCBU').value;
    const alias = document.getElementById('contactAlias').value;
    const banco = document.getElementById('contactBank').value;

    // Validación básica
    if (nombre === "" || cbu === "" || alias === "" || banco === "") {
        alert("Por favor, completa todos los campos del contacto.");
        return;
    }

    // Aquí podrías guardar el contacto en una lista en localStorage si quisieras.
    alert(`Contacto ${nombre} guardado con éxito.`);
    
    // Limpiar formulario y cerrar modal (Bootstrap 5 way)
    document.getElementById('contactForm').reset();
    const modalElement = document.getElementById('newContactModal');
    const modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();
}

function procesarEnvio() {
    const montoEnvio = 5000; // Valor de prueba o capturado de un input
    const saldoActual = parseFloat(localStorage.getItem('balance'));

    if (saldoActual >= montoEnvio) {
        // 1. Restar del saldo
        const nuevoSaldo = saldoActual - montoEnvio;
        localStorage.setItem('balance', nuevoSaldo.toFixed(2));

        // 2. Registrar en movimientos
        let movimientos = JSON.parse(localStorage.getItem('transactions')) || [];
        movimientos.unshift({
            desc: "Envío de dinero",
            amount: montoEnvio,
            type: "send",
            date: new Date().toLocaleString()
        });
        localStorage.setItem('transactions', JSON.stringify(movimientos));

        alert("¡Envío realizado con éxito!");
        window.location.href = "menu.html";
    } else {
        alert("Error: Saldo insuficiente para realizar esta operación.");
    }
}
