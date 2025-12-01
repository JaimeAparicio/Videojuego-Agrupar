function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;
  const msg = document.getElementById("msg");

  // Login simple local
  const userCorrecto = "jugador1";
  const passCorrecta = "1234";

  if (user === userCorrecto && pass === passCorrecta) {
    msg.textContent = "Acceso concedido ⚡";
    msg.style.color = "lightgreen";

    // Aquí rediriges al juego
    setTimeout(() => {
      window.location.href = "dificultad.html"; 
    }, 800);

  } else {
    msg.textContent = "Datos incorrectos";
    msg.style.color = "red";
  }
}
