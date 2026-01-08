// script.js

// Esperamos a que todo el HTML cargue antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function () {

    // Verificamos si estamos en la página de Login (buscando el formulario)
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        // Escuchamos el evento "submit" (cuando se presiona el botón o Enter)
        loginForm.addEventListener('submit', function (event) {

            // Prevenimos que la página se recargue automáticamente
            event.preventDefault();

            // Obtenemos los valores de los campos
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // --- VALIDACIÓN BÁSICA (Requerimiento del PDF) ---
            // En un caso real, esto se verificaría con una base de datos.
            // Para este trabajo práctico, simularemos un usuario correcto.

            const usuarioCorrecto = "usuario@alkewallet.com";
            const passwordCorrecta = "123456";

            if (email === usuarioCorrecto && password === passwordCorrecta) {
                // Si es correcto, redirigimos al menú
                window.location.href = "menu.html";
            } else {
                // Si es incorrecto, mostramos alerta
                alert("Credenciales incorrectas. Intenta con:\nUsuario: usuario@alkewallet.com\nPass: 123456");
            }
        });
    }
    // --- LÓGICA DE DEPÓSITOS (Requerimiento PDF Lección 5) ---

    // 1. Mostrar el saldo actual en el MENU
    const saldoElement = document.getElementById('saldoDisplay');

    // Obtenemos el saldo guardado o usamos 2500000 por defecto
    let saldoActual = localStorage.getItem('alkeWalletSaldo') || 2500000;

    if (saldoElement) {
        saldoElement.innerText = '$' + saldoActual;
    }

    // 2. Manejar el evento de DEPÓSITO
    const depositForm = document.getElementById('depositForm');

    if (depositForm) {
        depositForm.addEventListener('submit', function (event) {
            event.preventDefault(); // Evitamos recargar la página

            const montoInput = document.getElementById('montoDeposito');
            const monto = parseInt(montoInput.value); // Convertimos texto a número

            if (monto > 0) {
                // Sumamos el dinero
                saldoActual = parseInt(saldoActual) + monto;

                // Guardamos el nuevo saldo en la memoria del navegador
                localStorage.setItem('alkeWalletSaldo', saldoActual);

                alert(`¡Depósito exitoso! Tu nuevo saldo es: $${saldoActual}`);

                // Redirigimos al menú para ver el cambio
                window.location.href = "menu.html";
            } else {
                alert("Por favor, ingresa un monto válido mayor a 0.");
            }
        });
    }
    // --- LÓGICA DE ENVÍO DE DINERO (Requerimiento PDF Lección 5) ---

    const sendMoneyForm = document.getElementById('sendMoneyForm');

    if (sendMoneyForm) {
        // Mostramos el saldo actual en el input de ayuda visual (opcional)
        // Esto ayuda al usuario a saber cuánto puede gastar
        const saldoEnPantalla = document.querySelector('.form-text');
        if (saldoEnPantalla) {
            saldoEnPantalla.innerText = `Saldo disponible: $${saldoActual}`;
        }

        sendMoneyForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const montoEnvioInput = document.getElementById('montoEnvio');
            const contactoInput = document.getElementById('contacto');
            const montoEnvio = parseInt(montoEnvioInput.value);

            // VALIDACIONES
            if (!contactoInput.value || contactoInput.value === "Selecciona un contacto...") {
                alert("Por favor, selecciona un contacto válido.");
                return;
            }

            if (montoEnvio <= 0) {
                alert("El monto debe ser mayor a 0.");
                return;
            }

            if (montoEnvio > saldoActual) {
                alert("Fondos insuficientes. No puedes transferir más de lo que tienes.");
                return;
            }

            // Si pasa todas las validaciones, restamos el dinero
            saldoActual = parseInt(saldoActual) - montoEnvio;
            localStorage.setItem('alkeWalletSaldo', saldoActual);

            alert(`¡Transferencia exitosa! Enviaste $${montoEnvio}. Tu nuevo saldo es: $${saldoActual}`);
            window.location.href = "menu.html";
        });
    }
    // --- LÓGICA CON JQUERY (Requerimiento PDF Lección 6) ---
    // Función para ocultar/mostrar el saldo con animación

    // El signo $ llama a jQuery
    $('#toggleSaldo').on('click', function () {

        const saldo = $('#saldoDisplay');

        // Si el saldo está visible, lo ocultamos suavemente
        if (saldo.hasClass('visible')) {
            saldo.fadeOut(200, function () {
                $(this).text('*** ***'); // Cambiamos texto a asteriscos
                $(this).fadeIn(200);
            });
            saldo.removeClass('visible');
            $(this).find('i').removeClass('bi-eye-slash').addClass('bi-eye'); // Cambiamos ícono

        } else {
            // Si está oculto, lo mostramos (recuperamos el valor de localStorage)
            let saldoReal = localStorage.getItem('alkeWalletSaldo') || 2500000;

            saldo.fadeOut(200, function () {
                $(this).text('$' + saldoReal); // Ponemos el número real
                $(this).fadeIn(200);
            });
            saldo.addClass('visible');
            $(this).find('i').removeClass('bi-eye').addClass('bi-eye-slash');
        }
    });

    // Marcamos el saldo como visible al inicio para que funcione la lógica
    $('#saldoDisplay').addClass('visible');
});