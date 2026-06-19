// 🔥 ADICIONADO: fundo de estrelas
const canvas = document.createElement("canvas");
canvas.id = "stars";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let estrelas = [];

for(let i=0;i<120;i++){
    estrelas.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*2,
        d:Math.random()*1
    });
}

function animar(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="white";

    estrelas.forEach(e=>{
        ctx.beginPath();
        ctx.arc(e.x,e.y,e.r,0,Math.PI*2);
        ctx.fill();
        e.y+=e.d;

        if(e.y>canvas.height) e.y=0;
    });

    requestAnimationFrame(animar);
}

animar();

alert("JavaScript está funcionando!");
function mudarTexto(){
    document.getElementById("titulo").innerText = "Funcionou!";
}
function responder(){
    alert("Resposta registrada!");
}
// 🌌 FUNDO DE ESTRELAS
const canvas = document.createElement("canvas");
canvas.id = "stars";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let estrelas = [];

for(let i=0;i<150;i++){
    estrelas.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*2,
        d:Math.random()*1
    });
}

function animar(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="white";

    estrelas.forEach(e=>{
        ctx.beginPath();
        ctx.arc(e.x,e.y,e.r,0,Math.PI*2);
        ctx.fill();
        e.y += e.d;

        if(e.y > canvas.height) e.y = 0;
    });

    requestAnimationFrame(animar);
}

animar();

// 🔥 efeito ao clicar nos cards
document.querySelectorAll(".card").forEach(card=>{
    card.addEventListener("click", ()=>{
        card.style.transform = "scale(0.95)";
        setTimeout(()=>{
            card.style.transform = "scale(1)";
        },200);
    });
});

// 🌠 FUNDO DE ESTRELAS

const canvas = document.createElement("canvas");

canvas.id = "stars";

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

function resize(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);

resize();

let estrelas = [];

for(let i=0;i<150;i++){

    estrelas.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2,

        d:Math.random()*1
    });
}

function animar(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    estrelas.forEach(e=>{

        ctx.beginPath();

        ctx.arc(e.x,e.y,e.r,0,Math.PI*2);

        ctx.fill();

        e.y += e.d;

        if(e.y > canvas.height){

            e.y = 0;
        }
    });

    requestAnimationFrame(animar);
}

animar();

// 🌌 efeito simples

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.08)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

// 🌌 EFEITO NOS CARDS

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.08)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});

// =====================================================
// ⚡ MOTOR DO MYFUTURE PATH (VÍDEOS, QUIZ E RANKING)
// =====================================================

// Banco de Dados de Vídeos, Perguntas do Quiz por Profissão
const dadosProfissoes = {
    ia: {
        titulo: "Desenvolvedor de Inteligência Artificial",
        videoUrl: "https://www.youtube.com/embed/57WvEovLgHw", // Vídeo explicativo sobre carreira em IA
        perguntas: [
            { q: "Qual a linguagem mais utilizada para criar IAs atualmente?", o: ["Java", "Python", "PHP", "C++"], a: 1 },
            { q: "O que significa 'Machine Learning'?", o: ["Máquinas Limpas", "Aprendizado de Máquina", "Corte Mecânico", "Internet das Coisas"], a: 1 }
        ]
    },
    software: {
        titulo: "Engenharia de Software",
        videoUrl: "https://www.youtube.com/embed/S9uPNppGsGo", // Vídeo sobre rotina de Eng. Software
        perguntas: [
            { q: "O que significa a sigla API?", o: ["Application Programming Interface", "Advanced Program Integration", "Alocação Provisória Interna", "Android Personal Intel"], a: 0 },
            { q: "Qual dessas alternativas representa um banco de dados?", o: ["HTML", "CSS", "PostgreSQL", "React"], a: 2 }
        ]
    },
    uxui: {
        titulo: "Designer UX/UI",
        videoUrl: "https://www.youtube.com/embed/7Vp96_Y_B7E", 
        perguntas: [
            { q: "Qual o foco principal do UX Design?", o: ["Escrever o código", "A experiência do usuário", "Configurar servidores", "Criar logotipos em vetor"], a: 1 }
        ]
    },
    ciber: {
        titulo: "Especialista em Cibersegurança",
        videoUrl: "https://www.youtube.com/embed/Z8m9v6bLzYg",
        perguntas: [
            { q: "O que caracteriza um ataque de Phishing?", o: ["Inundar o servidor com tráfego", "Mensagens falsas para roubar dados", "Quebrar senhas por força bruta", "Roubo físico de HDs"], a: 1 }
        ]
    },
    dados: {
        titulo: "Cientista de Dados",
        videoUrl: "https://www.youtube.com/embed/z0N96X8wF0M",
        perguntas: [
            { q: "Qual o principal objetivo do Big Data?", o: ["Deletar arquivos antigos", "Analisar grandes volumes de dados para insights", "Criar interfaces bonitas", "Aumentar a velocidade do processador"], a: 1 }
        ]
    },
    jogos: {
        titulo: "Desenvolvedor de Jogos (Games)",
        videoUrl: "https://www.youtube.com/embed/9w_0S3_P3fU",
        perguntas: [
            { q: "Qual dessas é uma famosa Engine de desenvolvimento de jogos?", o: ["Unity", "Photoshop", "Excel", "Node.js"], a: 0 }
        ]
    }
};

// Variáveis Globais de Controle do Quiz Atual
let profissaoAtual = "";
let perguntaAtualIndex = 0;
let pontuacaoAtual = 0;

// Abre a Janela flutuante com informações personalizadas
function abrirProfissao(idProfissao) {
    const modal = document.getElementById("janela-profissao");
    const dados = dadosProfissoes[idProfissao] || {
        titulo: "Especialista do Futuro",
        videoUrl: "https://www.youtube.com/embed/57WvEovLgHw", // Fallback padrão
        perguntas: [{ q: "Pronto para dominar as tecnologias de amanhã?", o: ["Sim!", "Com certeza!"], a: 0 }]
    };

    profissaoAtual = idProfissao;
    perguntaAtualIndex = 0;
    pontuacaoAtual = 0;

    // Injeta título e Vídeo
    document.getElementById("modal-titulo").innerText = dados.titulo;
    document.getElementById("modal-video").src = dados.videoUrl;

    // Reset de telas internas
    document.getElementById("quiz-container-modal").style.display = "block";
    document.getElementById("ranking-container-modal").style.display = "none";

    modal.style.display = "block";
    renderizarPergunta();
}

// Fecha a janela e para o vídeo
function fecharJanelaProfissao() {
    document.getElementById("janela-profissao").style.display = "none";
    document.getElementById("modal-video").src = ""; // Desliga o áudio do vídeo ao fechar
}

// Renderiza a pergunta atual na tela
function renderizarPergunta() {
    const dados = dadosProfissoes[profissaoAtual] || { perguntas: [] };
    const containerOpcoes = document.getElementById("opcoes-container");
    const textoPergunta = document.getElementById("pergunta-texto");
    const btnProxima = document.getElementById("btn-proxima-pergunta");

    btnProxima.style.display = "none";
    containerOpcoes.innerHTML = "";

    if (perguntaAtualIndex < dados.perguntas.length) {
        const item = dados.perguntas[perguntaAtualIndex];
        textoPergunta.innerText = `${perguntaAtualIndex + 1}. ${item.q}`;

        item.o.forEach((opcao, idx) => {
            const btn = document.createElement("button");
            btn.className = "opcao-btn";
            btn.innerText = opcao;
            btn.onclick = () => verificarResposta(idx, item.a, btn);
            containerOpcoes.appendChild(btn);
        });
    } else {
        exibirRanking();
    }
}

// Valida a escolha do usuário
function verificarResposta(escolhida, correta, elementoBotao) {
    const botoes = document.querySelectorAll(".opcao-btn");
    botoes.forEach(b => b.disabled = true); // Bloqueia outros cliques

    if (escolhida === correta) {
        elementoBotao.style.backgroundColor = "#00dfa2"; // Verde
        pontuacaoAtual += 50; // Adiciona pontos ao ranking
    } else {
        elementoBotao.style.backgroundColor = "#e50914"; // Vermelho
        botoes[correta].style.backgroundColor = "#00dfa2"; // Revela a correta
    }
    
    document.getElementById("btn-proxima-pergunta").style.display = "inline-block";
}

function proximaPergunta() {
    perguntaAtualIndex++;
    renderizarPergunta();
}

// Salva pontuação no banco local e mostra o ranking personalizado
function exibirRanking() {
    document.getElementById("quiz-container-modal").style.display = "none";
    const rankingBox = document.getElementById("ranking-container-modal");
    rankingBox.style.display = "block";

    // Simulação de nomes para compor o Ranking Dinâmico Personalizado
    let rankingLocal = JSON.parse(localStorage.getItem(`ranking_${profissaoAtual}`)) || [
        { nome: "Cyber_Alchemist", pontos: 90 },
        { nome: "Neo_Dev", pontos: 70 },
        { nome: "ByteQueen", pontos: 40 }
    ];

    // Adiciona o jogador atual no ranking simulado
    rankingLocal.push({ nome: "Você (Explorador)", pontos: pontuacaoAtual });
    
    // Ordena do maior para o menor ponto
    rankingLocal.sort((a, b) => b.pontos - a.pontos);

    const listaOl = document.getElementById("lista-ranking");
    listaOl.innerHTML = "";
    
    rankingLocal.slice(0, 5).forEach(pos => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${pos.nome}</span> — ${pos.pontos} XP`;
        if(pos.nome.includes("Você")) li.style.color = "#00dfa2";
        listaOl.appendChild(li);
    });
}

function reiniciarQuizAtual() {
    abrirProfissao(profissaoAtual);
}

function abrirQuizGeral() {
    // Atalho do menu direciona para a primeira profissão de teste
    abrirProfissao('ia');
}

// =====================================================
// ⚡ MOTOR DINÂMICO PARA AS PÁGINAS INDIVIDUAIS
// =====================================================

const dadosProfissoes = {
    "ia.html": {
        titulo: "Desenvolvedor de Inteligência Artificial",
        videoUrl: "https://www.youtube.com/embed/57WvEovLgHw",
        perguntas: [
            { q: "Qual a linguagem mais utilizada em IA?", o: ["Java", "Python", "C", "PHP"], a: 1 },
            { q: "O que é Machine Learning?", o: ["Hardware limpo", "Aprendizado de Máquina", "Corte Mecânico"], a: 1 }
        ]
    },
    "software.html": {
        titulo: "Engenharia de Software",
        videoUrl: "https://www.youtube.com/embed/S9uPNppGsGo",
        perguntas: [
            { q: "O que significa API?", o: ["Interface de Programação de Aplicações", "Advanced Program Integration"], a: 0 }
        ]
    },
    "ciber.html": {
        titulo: "Especialista em Cibersegurança",
        videoUrl: "https://www.youtube.com/embed/Z8m9v6bLzYg",
        perguntas: [
            { q: "O que é um ataque de Phishing?", o: ["Inundar servidores", "Emails/mensagens falsas para roubo de dados"], a: 1 }
        ]
    },
    "dados.html": {
        titulo: "Cientista de Dados",
        videoUrl: "https://www.youtube.com/embed/z0N96X8wF0M",
        perguntas: [
            { q: "Qual o foco do Big Data?", o: ["Formatar discos", "Análise de grandes volumes de dados"], a: 1 }
        ]
    },
    "desenvolvedor-jogos.html": {
        titulo: "Desenvolvedor de Jogos",
        videoUrl: "https://www.youtube.com/embed/9w_0S3_P3fU",
        perguntas: [
            { q: "Qual destes é um motor de jogos (Engine)?", o: ["Unity", "Excel", "Photoshop"], a: 0 }
        ]
    }
    // Dica: Podes continuar a adicionar aqui os dados para "advogado.html", "bombeiro.html", etc.
};

let paginaAtual = "";
let perguntaAtualIndex = 0;
let pontuacaoAtual = 0;

// Função chamada automaticamente pelas páginas secundárias
function carregarDadosDaPaginaAtual() {
    // Descobre o nome do ficheiro atual (Ex: ia.html)
    const caminho = window.location.pathname;
    paginaAtual = caminho.substring(caminho.lastIndexOf('/') + 1);

    const dados = dadosProfissoes[paginaAtual];

    if (dados) {
        document.getElementById("profissao-titulo").innerText = dados.titulo;
        document.getElementById("profissao-video").src = dados.videoUrl;
        renderizarPergunta();
    }
}

function renderizarPergunta() {
    const dados = dadosProfissoes[paginaAtual];
    if (!dados) return;

    const containerOpcoes = document.getElementById("opcoes-container");
    const textoPergunta = document.getElementById("pergunta-texto");
    const btnProxima = document.getElementById("btn-proxima-pergunta");

    btnProxima.style.display = "none";
    containerOpcoes.innerHTML = "";

    if (perguntaAtualIndex < dados.perguntas.length) {
        const item = dados.perguntas[perguntaAtualIndex];
        textoPergunta.innerText = `${perguntaAtualIndex + 1}. ${item.q}`;

        item.o.forEach((opcao, idx) => {
            const btn = document.createElement("button");
            btn.className = "opcao-btn";
            btn.style.width = "100%";
            btn.style.margin = "5px 0";
            btn.style.padding = "10px";
            btn.innerText = _sanitizarTexto(opcao);
            btn.onclick = () => verificarResposta(idx, item.a, btn);
            containerOpcoes.appendChild(btn);
        });
    } else {
        exibirRanking();
    }
}

function verificarResposta(escolhida, correta, elementoBotao) {
    const botoes = document.querySelectorAll(".opcao-btn");
    botoes.forEach(b => b.disabled = true);

    if (escolhida === correta) {
        elementoBotao.style.backgroundColor = "#00dfa2"; // Verde se acertou
        pontuacaoAtual += 50;
    } else {
        elementoBotao.style.backgroundColor = "#e50914"; // Vermelho se errou
        botoes[correta].style.backgroundColor = "#00dfa2";
    }
    document.getElementById("btn-proxima-pergunta").style.display = "inline-block";
}

function proximaPergunta() {
    perguntaAtualIndex++;
    renderizarPergunta();
}

function exibirRanking() {
    document.getElementById("quiz-container-pagina").style.display = "none";
    const rankingBox = document.getElementById("ranking-container-pagina");
    rankingBox.style.display = "block";

    let rankingLocal = JSON.parse(localStorage.getItem(`ranking_${paginaAtual}`)) || [
        { nome: "Cyber_Alchemist", pontos: 100 },
        { nome: "Alpha_Coder", pontos: 50 }
    ];

    rankingLocal.push({ nome: "Você (Explorador)", pontos: pontuacaoAtual });
    rankingLocal.sort((a, b) => b.pontos - a.pontos);

    const listaOl = document.getElementById("lista-ranking");
    listaOl.innerHTML = "";

    rankingLocal.slice(0, 5).forEach(pos => {
        const li = document.createElement("li");
        li.style.color = "#ffb84c";
        li.style.margin = "8px 0";
        li.innerHTML = `<strong style="color:white;">${pos.nome}</strong> — ${pos.pontos} XP`;
        if (pos.nome.includes("Você")) li.style.color = "#00dfa2";
        listaOl.appendChild(li);
    });
}

function reiniciarQuizAtual() {
    perguntaAtualIndex = 0;
    pontuacaoAtual = 0;
    document.getElementById("quiz-container-pagina").style.display = "block";
    document.getElementById("ranking-container-pagina").style.display = "none";
    renderizarPergunta();
}

function _sanitizarTexto(texto) {
    return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'

ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>
    <App />
  </React.StrictMode>

)

import ChallengeCard from "./ChallengeCard"

function App() {

  return (
    <div>
      <ChallengeCard />
    </div>
  )

}

export default App