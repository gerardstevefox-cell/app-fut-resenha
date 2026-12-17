// ---------- TIMER ----------
let duracao = 10 * 60;
let tempoRestante = duracao;
let timerInterval = null;
let fimPrevisto = 0;

const telatempo = document.getElementById('tempo');
const inputMinutos = document.getElementById('inputMinutos');
const btPlay = document.getElementById('btnPlay');
const btZerar = document.getElementById('btnZerar');
const atalhos = document.querySelectorAll('.atalho');

function atualizarTela() {
    const min = Math.floor(tempoRestante / 60);
    const seg = tempoRestante % 60;
    telatempo.textContent =
        String(min).padStart(2, '0') + ':' + String(seg).padStart(2, '0');

    if (timerInterval !== null) {
        btPlay.textContent = 'Pausar';
    } else if (tempoRestante > 0 && tempoRestante < duracao) {
        btPlay.textContent = 'Continuar';
    } else {
        btPlay.textContent = 'Iniciar';
    }
}

function definirMinutos(min) {
    pausar();
    duracao = Math.round(min * 60);
    tempoRestante = duracao;
    telatempo.classList.remove('acabou');
    atualizarTela();
}

function iniciar() {
    if (tempoRestante <= 0) tempoRestante = duracao;
    fimPrevisto = Date.now() + tempoRestante * 1000;
    timerInterval = setInterval(tick, 250);
    telatempo.classList.remove('acabou');
    atualizarTela();
}

function pausar() {
    clearInterval(timerInterval);
    timerInterval = null;
    atualizarTela();
}

function tick() {
    tempoRestante = Math.ceil((fimPrevisto - Date.now()) / 1000);
    if (tempoRestante <= 0) {
        tempoRestante = 0;
        pausar();
        telatempo.classList.add('acabou');
        if (navigator.vibrate) navigator.vibrate([500, 200, 500]);
    }
    atualizarTela();
}

function alternar() {
    if (timerInterval !== null) {
        pausar();
    } else {
        iniciar();
    }
}

function zerar() {
    pausar();
    tempoRestante = duracao;
    telatempo.classList.remove('acabou');
    atualizarTela();
}

btPlay.addEventListener('click', alternar);
btZerar.addEventListener('click', zerar);

inputMinutos.addEventListener('input', function () {
    const min = Number(inputMinutos.value);
    if (min > 0) definirMinutos(min);
});

atalhos.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const min = Number(botao.dataset.min);
        inputMinutos.value = min;
        definirMinutos(min);
    });
});

atualizarTela();


// ---------- JOGADORES ----------
let jogadores = [];

const inputNome = document.getElementById('inputNome');
const checkGoleiro = document.getElementById('checkGoleiro');
const btAdicionar = document.getElementById('btnAdicionar');
const listaJogadores = document.getElementById('listaJogadores');

function salvarJogadores() {
    localStorage.setItem('jogadores', JSON.stringify(jogadores));
}

function carregarJogadores() {
    const salvo = localStorage.getItem('jogadores');
    if (salvo === null) return [];
    return JSON.parse(salvo);
}

function adicionarJogador() {
    const nome = inputNome.value.trim();
    if (nome === '') {
        alert('Digite o nome do jogador!');
        return;
    }
    const jogador = {
        id: Date.now(),
        nome: nome,
        goleiro: checkGoleiro.checked
    };
    jogadores.push(jogador);
    salvarJogadores();
    mostrarJogadores();
    inputNome.value = '';
    checkGoleiro.checked = false;
    inputNome.focus();
}

function removerJogador(id) {
    jogadores = jogadores.filter(function (j) {
        return j.id !== id;
    });
    salvarJogadores();
    mostrarJogadores();
}

function mostrarJogadores() {
    listaJogadores.innerHTML = '';
    jogadores.forEach(function (jogador) {
        const li = document.createElement('li');

        const texto = document.createElement('span');
        texto.textContent = jogador.goleiro ? '🧤 ' + jogador.nome : jogador.nome;

        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'Remover';
        btnRemover.className = 'btn-remover';
        btnRemover.addEventListener('click', function () {
            removerJogador(jogador.id);
        });

        li.appendChild(texto);
        li.appendChild(btnRemover);
        listaJogadores.appendChild(li);
    });
}

btAdicionar.addEventListener('click', adicionarJogador);

jogadores = carregarJogadores();
mostrarJogadores();