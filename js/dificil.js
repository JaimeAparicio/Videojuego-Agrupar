let tiempo = 38;
const sonidoGanar = new Audio("sonidos/Ganar.mp3");
const sonidoPerder = new Audio("sonidos/Perder.mp3");
let timerInterval;
let pausado = false;

const objetos = [
    // Frutas
    { img: "img3/tomate.png", carpeta: "Frutas" },
    { img: "img3/banano.png", carpeta: "Frutas" },
    { img: "img3/fresa.png", carpeta: "Frutas" },
    { img: "img3/kiwi.png", carpeta: "Frutas" },
    { img: "img3/manzana.png", carpeta: "Frutas" },
    { img: "img3/naranja.png", carpeta: "Frutas" },

    // Verduras
    { img: "img3/brocoli.png", carpeta: "Verduras" },
    { img: "img3/apio.png", carpeta: "Verduras" },
    { img: "img3/espinaca.png", carpeta: "Verduras" },
    { img: "img3/alcachofa.png", carpeta: "Verduras" },
    { img: "img3/lechuga.png", carpeta: "Verduras" },

    // Hortalizas
    { img: "img3/papa.png", carpeta: "Horta" },
    { img: "img3/cebolla.png", carpeta: "Horta" },
    { img: "img3/ajo.png", carpeta: "Horta" },
    { img: "img3/remolacha.png", carpeta: "Horta" },
    { img: "img3/zanahoria.png", carpeta: "Horta" },
];

// Mezclar objetos
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

const cont = document.getElementById("objetosContainer");
const shuffleObjs = shuffle([...objetos]);

shuffleObjs.forEach((obj, i) => {
    const img = document.createElement("img");
    img.src = obj.img;
    img.classList.add("objeto");
    img.draggable = true;
    img.id = "obj" + i;
    img.dataset.correct = obj.carpeta;

    img.addEventListener("dragstart", e => {
        e.dataTransfer.setData("id", img.id);
    });

    cont.appendChild(img);
});

// Carpetas drop
document.querySelectorAll(".carpeta").forEach(carp => {
    carp.addEventListener("dragover", e => e.preventDefault());
    carp.addEventListener("drop", e => {
        e.preventDefault();
        const id = e.dataTransfer.getData("id");
        const obj = document.getElementById(id);
        carp.appendChild(obj);
    });
});

// Timer
function iniciarTimer() {
    timerInterval = setInterval(() => {
        if (!pausado) {
            tiempo--;
            document.getElementById("timer").textContent = tiempo;

            if (tiempo <= 0) finalizarJuego(false);
        }
    }, 1000);
}

iniciarTimer();

// Botón pausa
const pauseMenu = document.getElementById("pauseMenu");

document.getElementById("btnPause").onclick = () => {
    pausado = true;
    pauseMenu.classList.remove("hidden");
};

document.getElementById("btnResume").onclick = () => {
    pausado = false;
    pauseMenu.classList.add("hidden");
};

// Finalización manual al colocar todos los objetos
document.addEventListener("mouseup", () => {
    const total = document.querySelectorAll(".objeto").length;
    const colocados = [...document.querySelectorAll(".carpeta img.objeto")].length;

    if (colocados === total) evaluarResultado();
});

function evaluarResultado() {
    pausado = true;
    clearInterval(timerInterval);

    const objetos = document.querySelectorAll(".objeto");
    let errores = 0;

    objetos.forEach(obj => {
        const carpetaActual = obj.parentElement.id;
        const carpetaCorrecta = obj.dataset.correct;

        if (carpetaActual !== carpetaCorrecta) errores++;
    });

    if (errores === 0) finalizarJuego(true);
    else finalizarJuego(false);
}

function finalizarJuego(gano) {
    pausado = true;
    clearInterval(timerInterval);

    const final = document.getElementById("finalScreen");
    const msg = document.getElementById("finalMessage");

    if (gano) {
        msg.textContent = "¡GANASTE!";
        // SONIDO DE GANAR AQUÍ
        sonidoGanar.play();
    } else {
        msg.textContent = "¡PERDISTE!";
        // SONIDO DE PERDER AQUÍ
        sonidoPerder.play();
    }

    final.classList.remove("hidden");
}