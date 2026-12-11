let abierta = false;

// Función global para abrir la Pokéball al hacer clic
function abrirPokeball() {
    if (abierta) return;
    abierta = true;

    const pokeball = document.getElementById('pokeball');
    const pantallaPokeball = document.getElementById('pantallaPokeball');
    const cartelEleccion = document.getElementById('cartelEleccion');
    const contenidoRomantico = document.getElementById('contenidoRomantico');

    pokeball.classList.add('pokeball-abierta');
    lanzarParticulas(['✨', '⚡', '❤️'], 30);

    setTimeout(() => {
        pantallaPokeball.classList.add('oculto');
        cartelEleccion.classList.remove('oculto');
    }, 450);

    setTimeout(() => {
        cartelEleccion.classList.add('oculto');
        contenidoRomantico.classList.remove('oculto');
    }, 2400);
}

// Botón "Huir" que escapa por toda la pantalla
const btnNo = document.getElementById('btnNo');

function escaparBoton() {
    if (btnNo.parentElement !== document.body) {
        document.body.appendChild(btnNo);
    }

    const margen = 30;
    const maxX = Math.max(margen, window.innerWidth - btnNo.offsetWidth - margen);
    const maxY = Math.max(margen, window.innerHeight - btnNo.offsetHeight - margen);

    const nuevaX = Math.floor(Math.random() * (maxX - margen + 1)) + margen;
    const nuevaY = Math.floor(Math.random() * (maxY - margen + 1)) + margen;

    btnNo.style.position = 'fixed';
    btnNo.style.left = `${nuevaX}px`;
    btnNo.style.top = `${nuevaY}px`;
    btnNo.style.zIndex = '100';
    btnNo.style.transition = 'left 0.2s ease, top 0.2s ease';
}

btnNo.addEventListener('mouseover', escaparBoton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    escaparBoton();
});

// Celebración al presionar "¡Sí, acepto!"
const btnSi = document.getElementById('btnSi');
const contenidoRomantico = document.getElementById('contenidoRomantico');
const mensajeFinal = document.getElementById('mensajeFinal');

btnSi.addEventListener('click', () => {
    contenidoRomantico.classList.add('oculto');
    btnNo.style.display = 'none';
    mensajeFinal.classList.remove('oculto');
    lanzarParticulas(['❤️', '💖', '⚡', '✨', '🌸'], 65);
});

// Abrir la carta final
const btnAbrirCarta = document.getElementById('btnAbrirCarta');
const cartaFinal = document.getElementById('cartaFinal');

btnAbrirCarta.addEventListener('click', () => {
    mensajeFinal.classList.add('oculto');
    cartaFinal.classList.remove('oculto');
    lanzarParticulas(['💌', '❤️', '✨', '🌸'], 40);
});

// Lluvia de partículas
function lanzarParticulas(emojis, cantidad) {
    for (let i = 0; i < cantidad; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.classList.add('particula');
            p.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            p.style.left = Math.random() * 100 + 'vw';
            p.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
            document.body.appendChild(p);

            setTimeout(() => p.remove(), 4500);
        }, i * 65);
    }
}