const   DURACAO = 10 * 60  // 'Duração em segundos (10 minutos)
let tempoRestante = DURACAO
let timerInterval = null

const telatempo = document.getElementById('tempo');
const btIniciar = document.getElementById('btnIniciar');
const btPausar = document.getElementById('btnPausar');
const btZerar = document.getElementById('btnZerar');

function atualizarTela() {
    const min = Math.floor(tempoRestante / 60);
    const seg = tempoRestante % 60;
    telatempo.textContent = 
    String(min).padStart(2, '0') + ':' + String(seg).padStart(2, '0');
}
