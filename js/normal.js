let tiempo = 38;
const sonidoGanar = new Audio("sonidos/Ganar.mp3");
const sonidoPerder = new Audio("sonidos/Perder.mp3");
let timerInterval;
let pausado = false;

const objetos = [
    // Carnivoros
    { img: "img2/tigre.png", carpeta: "Carniv" },
    { img: "img2/Tiburon.png", carpeta: "Carniv" },
    { img: "img2/ornitorrinco.png", carpeta: "Carniv" },
    { img: "img2/oso.png", carpeta: "Carniv" },
    { img: "img2/pingüino.png", carpeta: "Carniv" },
    { img: "img2/leon.png", carpeta: "Carniv" },

    // Herviboros
    { img: "img2/rinoceronte.png", carpeta: "Herbiv" },
    { img: "img2/Hipopotamo.png", carpeta: "Herbiv" },
    { img: "img2/koala.png", carpeta: "Herbiv" },
    { img: "img2/jirafa.png", carpeta: "Herbiv" },
    { img: "img2/elefante.png", carpeta: "Herbiv" },

    // Omnivoros
    { img: "img2/zorrillo.png", carpeta: "Omniv" },
    { img: "img2/mono.png", carpeta: "Omniv" },
    { img: "img2/Erizo.png", carpeta: "Omniv" },
    { img: "img2/avestruz.png", carpeta: "Omniv" },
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