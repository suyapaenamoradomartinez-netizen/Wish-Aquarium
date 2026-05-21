// --- SISTEMA DE MEMORIA DEL PEZ ---
let estadoConfirmado = { especie: "pez-goldfish", color: "color-naranja", accesorioCabeza: "", accesorioOjo: "" };
let estadoTemporal = { ...estadoConfirmado };

// --- NUEVA LÓGICA DE MOVIMIENTO (Vida propia) ---
let pezX = 50; // Porcentaje
let pezY = 50;
let objetivoX = 50;
let objetivoY = 50;

function moverPezVidaPropia() {
    const pez = document.getElementById("mi-pez");
    if (!pez) return;

    // Calcular distancia al objetivo
    let dx = objetivoX - pezX;
    let dy = objetivoY - pezY;
    
    // Suavizado del movimiento
    pezX += dx * 0.02;
    pezY += dy * 0.02;

    // Aplicar posición
    pez.style.left = pezX + "%";
    pez.style.top = pezY + "%";

    // Cambiar objetivo aleatoriamente cada cierto tiempo
    if (Math.random() < 0.01) {
        objetivoX = Math.random() * 80 + 10;
        objetivoY = Math.random() * 60 + 20;
    }
    
    requestAnimationFrame(moverPezVidaPropia);
}

// Iniciar nado al cargar
window.onload = () => {
    moverPezVidaPropia();
    lanzarBurbujasMarinas();
};

// --- SINTETIZADOR DE SONIDO Y MANTENIMIENTO ---
let audioCtx = null;
function reproducirSonidoBurbuja() {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.09);
    } catch(e) {}
}

// --- FLUJO DE PANTALLAS ---
function avanzarALogin() { reproducirSonidoBurbuja(); document.getElementById("pantalla-bienvenida").classList.remove("active"); document.getElementById("pantalla-login").classList.add("active"); }
function avanzarACrearDeseo() { reproducirSonidoBurbuja(); document.getElementById("pantalla-login").classList.remove("active"); document.getElementById("pantalla-crear-deseo").classList.add("active"); }
function darVidaAlPez() {
    reproducirSonidoBurbuja();
    document.getElementById("pantalla-crear-deseo").classList.remove("active");
    document.getElementById("interfaz-acuario").style.display = "flex";
}

// --- CLÓSET Y ESTILO ---
function abrirPanelEstilo() {
    reproducirSonidoBurbuja();
    estadoTemporal = { ...estadoConfirmado };
    actualizarVistaPez(estadoTemporal);
    document.getElementById("interfaz-acuario").classList.add("modo-closet-abierto");
    document.getElementById("panel-estilo").style.display = "block";
}

function actualizarVistaPez(config) {
    const pez = document.getElementById("mi-pez");
    if (!pez) return;
    pez.className = `pez-base ${config.especie} ${config.color}`;
    document.getElementById("slot-cabeza").innerHTML = config.accesorioCabeza;
    document.getElementById("slot-ojo").innerHTML = config.accesorioOjo;
}

function guardarCambiosEstilo() { reproducirSonidoBurbuja(); estadoConfirmado = { ...estadoTemporal }; cerrarPanelEstilo(); }
function cerrarPanelEstilo() { document.getElementById("interfaz-acuario").classList.remove("modo-closet-abierto"); document.getElementById("panel-estilo").style.display = "none"; }

// --- INTERACCIONES: ALIMENTAR CON BRILLO ---
let alimentadoHoy = false;
function alimentarPezAnimacion() {
    reproducirSonidoBurbuja();
    if(alimentadoHoy) { 
        alert("¡Tu pez ya está lleno por hoy!"); 
        return; 
    }
    
    const pez = document.getElementById("mi-pez");
    pez.style.filter = "drop-shadow(0 0 20px #fff700)"; // Aura brillante
    alimentadoHoy = true;
    
    setTimeout(() => { pez.style.filter = "none"; }, 1500);
}

// --- MOTOR DE BURBUJAS ---
function lanzarBurbujasMarinas() {
    setInterval(() => {
        const b = document.createElement('div');
        b.className = 'burbuja-particula';
        b.style.left = Math.random() * 100 + 'vw';
        b.style.bottom = '-20px';
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 8000);
    }, 800);
}