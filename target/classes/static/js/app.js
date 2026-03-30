function mostrar(msg, ok = false) {
    const m = document.getElementById("mensaje");
    if (!m) return;

    m.style.color = ok ? "green" : "red";
    m.innerText = msg;
}

// VALIDACIONES (NO TOCADAS)
function validarTexto(texto, min, max) {
    if (!texto) return "❌ Campo vacío";
    if (texto.length < min) return "❌ Muy corto";
    if (texto.length > max) return "❌ Muy largo";
    if (!/^[a-zA-Z0-9]+$/.test(texto)) return "❌ Caracteres especiales";
    return null;
}

function validarNumeroTexto(valor) {
    if (!/^[0-9]+$/.test(valor)) return "❌ Texto donde van números";
    return null;
}

function validarEdad(valor) {
    if (!valor) return "❌ Edad vacía";

    if (!/^[0-9]+$/.test(valor)) return "❌ Texto donde van números";

    const num = parseInt(valor);

    if (num < 18 || num > 100) {
        return "❌ Números fuera de rango (edad 18 - 100)";
    }

    return null;
}

function validarPasswordNumerica(valor) {
    if (!valor) return "❌ Contraseña vacía";

    if (!/^[0-9]+$/.test(valor)) return "❌ Texto donde van números";

    if (valor.length !== 6) {
        return "❌ Números fuera de rango 6";
    }

    return null;
}

function validarCorreo(correo) {
    if (!correo) return "❌ Correo vacío";

    if (!/^[^\s@]+@gmail\.com$/.test(correo)) {
        return "❌ Correo inválido";
    }

    return null;
}

// LOGIN
function login() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    let error =
        validarTexto(username, 3, 20) ||
        validarPasswordNumerica(password);

    if (error) return mostrar(error);

    fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
        .then(r => r.json())
        .then(d => {

            if (d.message && d.message.toLowerCase().includes("incorrectas")) {
                mostrar("❌ Credenciales incorrectas");
            } else {
                mostrar("✅ " + (d.message || "Login correcto"), true);
            }
        })
        .catch(() => mostrar("❌ Error en login"));
}

// REGISTER
function register() {

    const username = document.getElementById("registerUsername").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const edad = document.getElementById("registerEdad").value;

    let error =
        validarTexto(username, 3, 20) ||
        validarCorreo(email) ||
        validarPasswordNumerica(password) ||
        validarPasswordNumerica(confirmPassword) ||
        validarEdad(edad);

    if (error) return mostrar(error);

    if (password !== confirmPassword) {
        return mostrar("❌ Contraseñas no coinciden");
    }

    fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username,
            password,
            edad,
            email
        })
    })
        .then(r => r.json())
        .then(d => {
            if (d.message && d.message.toLowerCase().includes("existe")) {
                mostrar("❌ Usuario ya existe");
            } else {
                mostrar("✅ Usuario creado correctamente", true);
            }
        })
        .catch(() => mostrar("❌ Error en registro"));
}