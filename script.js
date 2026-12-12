// Función 1: Saludo dinámico en el inicio
function mostrarDatoCurioso() {
    const datos = [
        "Un día en Venus es más largo que un año en Venus.",
        "En Saturno y Júpiter podría llover diamantes.",
        "Las huellas de los astronautas en la Luna durarán millones de años.",
        "El Sol representa el 99.86% de toda la masa del Sistema Solar."
    ];
    const aleatorio = Math.floor(Math.random() * datos.length);
    const caja = document.getElementById("dato-curioso");
    if (caja) {
        caja.innerText = "💡 Dato espacial: " + datos[aleatorio];
        caja.style.padding = "1rem";
        caja.style.backgroundColor = "#1e293b";
        caja.style.borderRadius = "5px";
        caja.style.marginTop = "1rem";
    }
}

// Función 2: Calculadora de peso en Marte (Página 1)
function calcularPesoMarte() {
    const pesoTierra = document.getElementById("peso").value;
    const resultado = document.getElementById("resultado-peso");
    
    if (pesoTierra > 0) {
        // La gravedad de Marte es aprox. 38% la de la Tierra
        const pesoMarte = (pesoTierra * 0.38).toFixed(2);
        resultado.innerText = `Tu peso en Marte sería de ${pesoMarte} kg.`;
    } else {
        resultado.innerText = "Por favor, ingresa un peso válido mayor a 0.";
    }
}

// Función 3: Evaluar respuesta de trivia (Página 2)
function verificarTrivia(respuesta) {
    const mensaje = document.getElementById("respuesta-trivia");
    if (respuesta === '1969') {
        mensaje.innerText = "✅ ¡Correcto! El Apolo 11 llegó a la Luna el 20 de julio de 1969.";
        mensaje.style.color = "#4ade80";
    } else {
        mensaje.innerText = "❌ Incorrecto. Inténtalo de nuevo.";
        mensaje.style.color = "#f87171";
    }
}

// Función 4: Simulador de envío de mensaje (Página 4)
function enviarFormulario(event) {
    event.preventDefault(); // Evita que la página se recargue
    const nombre = document.getElementById("nombre").value;
    const confirmacion = document.getElementById("mensaje-enviado");
    
    confirmacion.innerText = `🚀 ¡Gracias, ${nombre}! Tu mensaje ha sido transmitido a la estación espacial.`;
    confirmacion.style.color = "#38bdf8";
    document.getElementById("form-contacto").reset();
}