function mostrar(msg, ok = false) {
    const m = document.getElementById("mensaje");
    if (!m) return;
    m.style.color = ok ? "green" : "red";
    m.innerText = msg;
}

// VALIDACIONES
function validarTexto(texto, min, max) {
    if (!texto) return "❌ Campos vacíos";
    if (texto.length < min) return "❌ Muy corto";
    if (texto.length > max) return "❌ Muy largo";
    if (!/^[a-zA-Z0-9]+$/.test(texto)) return "❌ Caracteres especiales";
    return null;
}

function validarNumero(num, min, max, valorOriginal) {
    // validar vacío
    if (!valorOriginal) return "❌ Campo numérico vacío";

    if (isNaN(num)) return "❌ Debe ser número";
    if (num < min || num > max) return "❌ Fuera de rango";

    return null;
}

// LOGIN
function login() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    let error = validarTexto(username, 3, 20) || validarTexto(password, 3, 20);
    if (error) return mostrar(error);

    fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
        .then(r => r.json())
        .then(d => {

            if (d.message && d.message.toLowerCase().includes("incorrectas")) {
                mostrar("❌ " + d.message, false);
            } else {
                mostrar("✅ " + (d.message || "Login correcto"), true);
            }
        })
        .catch(() => mostrar("❌ Error en login"));
}

// REGISTER
function register() {
    console.log("Click en registrar");

    const username = document.getElementById("registerUsername").value;
    const password = document.getElementById("registerPassword").value;
    const edadInput = document.getElementById("registerEdad").value;
    const edad = parseInt(edadInput);

    let error =
        validarTexto(username, 3, 20) ||
        validarTexto(password, 3, 20) ||
        validarNumero(edad, 1, 120, edadInput);

    if (error) return mostrar(error);

    fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, edad })
    })
        .then(r => r.json())
        .then(d => {
            console.log(d);
            mostrar("✅ Usuario creado correctamente", true);
        })
        .catch(err => {
            console.error(err);
            mostrar("❌ Error en registro");
        });
}