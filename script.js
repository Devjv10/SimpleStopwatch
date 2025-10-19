let segundos = 0;
let minutos = 0;
let horas = 0;
let intervalo;

function iniciar() {
    intervalo = setInterval(() => {
        segundos++;
        if (segundos === 60) {
            segundos = 0;
            minutos++;
        }
        if (minutos === 60) {
            minutos = 0;
            horas++;
        }
        atualizarDisplay();
    }, 1000);
}

function parar() {
    clearInterval(intervalo);
}

function atualizarDisplay() {
    const display = document.getElementById('crono');
    let h = horas < 10 ? "0" + horas : horas;
    let m = minutos < 10 ? "0" + minutos : minutos;
    let s = segundos < 10 ? "0" + segundos : segundos;
    display.value = `${h}:${m}:${s}`;
}

document.getElementById('iniciar').addEventListener('click', iniciar);
document.getElementById('parar').addEventListener('click', parar);
