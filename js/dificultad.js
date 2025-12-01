let dificultadElegida = "";

function seleccionarDificultad(dif) {
    dificultadElegida = dif;

    // Mostrar mensaje (opcional)
    const msg = document.getElementById("difSeleccionada");
    msg.textContent = "Has seleccionado: " + dif.toUpperCase();

    // Mostrar botón JUGAR
    document.getElementById("btnJugar").style.display = "block";
}

function jugar() {
    if (dificultadElegida === "") return;

    // Redirecciones correctas
    if (dificultadElegida === "facil") {
        window.location.href = "facil.html";
    } 
    else if (dificultadElegida === "normal") {
        window.location.href = "normal.html";
    } 
    else if (dificultadElegida === "dificil") {
        window.location.href = "dificil.html";
    }
}