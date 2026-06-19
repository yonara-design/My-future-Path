/* ===================================================== */
/* 🔥 QUIZ DAS PROFISSÕES */
/* ===================================================== */

let nivel = 1;

let pontos = {

tecnologia:0,
saude:0,
criatividade:0,
justica:0

};

/* ===================================================== */
/* 🔥 PERGUNTAS */
/* ===================================================== */

const perguntas = [

{

pergunta:"Você gosta de criar coisas?",

respostas:[

{texto:"Aplicativos",tipo:"tecnologia"},

{texto:"Jogos",tipo:"criatividade"},

{texto:"Medicamentos",tipo:"saude"},

{texto:"Leis",tipo:"justica"}

]

},

{

pergunta:"Qual ambiente você prefere?",

respostas:[

{texto:"Hospital",tipo:"saude"},

{texto:"Empresa Tech",tipo:"tecnologia"},

{texto:"Estúdio",tipo:"criatividade"},

{texto:"Tribunal",tipo:"justica"}

]

},

{

pergunta:"O que mais combina com você?",

respostas:[

{texto:"Programação",tipo:"tecnologia"},

{texto:"Criatividade",tipo:"criatividade"},

{texto:"Ajudar Pessoas",tipo:"saude"},

{texto:"Defender Direitos",tipo:"justica"}

]

}

];

let perguntaAtual = 0;

/* ===================================================== */
/* 🔥 RESPONDER */
/* ===================================================== */

function responder(tipo){

pontos[tipo]++;

nivel++;

document.getElementById("nivel")
.innerHTML = "Nível " + nivel;

perguntaAtual++;

if(perguntaAtual < perguntas.length){

mostrarPergunta();

}

else{

mostrarResultado();

}

}

/* ===================================================== */
/* 🔥 MOSTRAR PERGUNTA */
/* ===================================================== */

function mostrarPergunta(){

let pergunta = perguntas[perguntaAtual];

document.getElementById("pergunta")
.innerHTML = pergunta.pergunta;

let respostasHTML = "";

pergunta.respostas.forEach(resposta => {

respostasHTML += `

<button onclick="responder('${resposta.tipo}')">

${resposta.texto}

</button>

`;

});

document.querySelector(".respostas")
.innerHTML = respostasHTML;

}

/* ===================================================== */
/* 🔥 RESULTADO */
/* ===================================================== */

function mostrarResultado(){

let maior = 0;

let carreira = "";

for(let area in pontos){

if(pontos[area] > maior){

maior = pontos[area];

carreira = area;

}

}

let profissao = "";

if(carreira == "tecnologia"){

profissao = "💻 Engenheiro de Software";

}

if(carreira == "saude"){

profissao = "🩺 Médico ou Enfermeiro";

}

if(carreira == "criatividade"){

profissao = "🎨 Designer ou Audiovisual";

}

if(carreira == "justica"){

profissao = "⚖️ Advogado";

}

document.getElementById("resultado")
.innerHTML = `

<h2>

Sua profissão ideal é:

<br><br>

${profissao}

</h2>

`;

document.querySelector(".pergunta-box")
.style.display = "none";

}
/* ===================================================== */
/* 🔥 QUIZ FUTURISTA */
/* ===================================================== */

let nivel = 1;
let pontos = 0;
let xp = 0;
let tempo = 30;
let perguntaAtual = 0;

/* ===================================================== */
/* 🔥 PERGUNTAS */
/* ===================================================== */

const perguntas = [

{

pergunta:
"Qual profissão trabalha com programação?",

respostas:[

{
texto:"Eng. Software",
correta:true
},

{
texto:"Dentista",
correta:false
},

{
texto:"Nutricionista",
correta:false
}

]

},

{

pergunta:
"Quem trabalha com saúde mental?",

respostas:[

{
texto:"Psicólogo",
correta:true
},

{
texto:"Bombeiro",
correta:false
},

{
texto:"Advogado",
correta:false
}

]

},

{

pergunta:
"Quem cria jogos?",

respostas:[

{
texto:"Dev Games",
correta:true
},

{
texto:"Veterinário",
correta:false
},

{
texto:"Farmacêutico",
correta:false
}

]

}

];

/* ===================================================== */
/* 🔥 MOSTRAR */
/* ===================================================== */

function mostrarPergunta(){

let pergunta =
perguntas[perguntaAtual];

document.getElementById(
"pergunta"
).innerHTML =
pergunta.pergunta;

let html = "";

pergunta.respostas.forEach(resposta=>{

html += `

<button onclick="
responder(${resposta.correta})
">

${resposta.texto}

</button>

`;

});

document.querySelector(
".respostas"
).innerHTML = html;

}

/* ===================================================== */
/* 🔥 RESPONDER */
/* ===================================================== */

function responder(correta){

if(correta){

document.getElementById(
"somAcerto"
).play();

pontos += 10;
xp += 20;

}

else{

document.getElementById(
"somErro"
).play();

}

document.getElementById(
"pontos"
).innerHTML = pontos;

document.getElementById(
"xp"
).innerHTML = xp;

perguntaAtual++;

if(perguntaAtual >= perguntas.length){

nivel++;

perguntaAtual = 0;

tempo = 30;

adicionarMedalha();

}

document.getElementById(
"nivel"
).innerHTML = nivel;

mostrarPergunta();

}

/* ===================================================== */
/* 🔥 MEDALHAS */
/* ===================================================== */

function adicionarMedalha(){

document.getElementById(
"medalhas"
).innerHTML +=

`

<div class="medalha">

🏆 Nível ${nivel}

</div>

`;

}

/* ===================================================== */
/* 🔥 TEMPO */
/* ===================================================== */

setInterval(()=>{

tempo--;

document.getElementById(
"tempo"
).innerHTML = tempo;

if(tempo <= 0){

alert("Tempo esgotado!");

tempo = 30;

}

},1000);

/* ===================================================== */
/* 🔥 RANKING */
/* ===================================================== */

function atualizarRanking(){

let usuario =
localStorage.getItem("usuario");

let ranking =
JSON.parse(
localStorage.getItem("ranking")
) || [];

ranking.push({

nome:usuario,
pontos:pontos

});

ranking.sort((a,b)=>
b.pontos - a.pontos
);

localStorage.setItem(
"ranking",
JSON.stringify(ranking)
);

mostrarRanking();

}

function mostrarRanking(){

let ranking =
JSON.parse(
localStorage.getItem("ranking")
) || [];

let html = "";

ranking.forEach(player=>{

html += `

<li>

${player.nome}
-
${player.pontos} pts

</li>

`;

});

document.getElementById(
"rankingLista"
).innerHTML = html;

}

mostrarPergunta();

mostrarRanking();

import { useState, useEffect } from 'react';

export default function FrontendQuizPage() {
  const originalQuestions = [
    {
      question: 'Qual é a principal função do HTML?',
      options: [
        'Criar animações',
        'Estruturar páginas web',
        'Gerenciar servidores',
        'Editar imagens'
      ],
      answer: 'Estruturar páginas web'
    },
    {
      question: 'Qual propriedade CSS altera a cor do texto?',
      options: ['background', 'font-size', 'color', 'display'],
      answer: 'color'
    },
    {
      question: 'O JavaScript é usado principalmente para:',
      options: [
        'Criar estrutura da página',
        'Adicionar interatividade',
        'Editar vídeos',
        'Criar banco de dados'
      ],
      answer: 'Adicionar interatividade'
    },
    {
      question: 'O que significa SEO?',
      options: [
        'Search Engine Optimization',
        'Search Easy Operation',
        'Software Engine Optimization',
        'Search Engine Output'
      ],
      answer: 'Search Engine Optimization'
    },
    {
      question: 'Qual tag HTML é usada para criar links?',
      options: ['<a>', '<link>', '<href>', '<url>'],
      answer: '<a>'
    },
    {
      question: 'Qual destas opções melhora a acessibilidade?',
      options: [
        'Usar imagens pesadas',
        'Adicionar texto alternativo nas imagens',
        'Remover títulos',
        'Desativar teclado'
      ],
      answer: 'Adicionar texto alternativo nas imagens'
    },
    {
      question:
        'Qual propriedade CSS é usada com Flexbox para centralizar elementos horizontalmente?',
      options: ['align-items', 'justify-content', 'display', 'position'],
      answer: 'justify-content'
    },
    {
      question: 'O que significa UX?',
      options: [
        'User Experience',
        'Ultra XML',
        'User Extension',
        'Universal Experience'
      ],
      answer: 'User Experience'
    },
    {
      question: 'Qual ferramenta foi citada na apostila para programar?',
      options: ['Canva', 'Photoshop', 'VS Code', 'Figma'],
      answer: 'VS Code'
    },
    {
      question: 'Qual destas práticas ajuda no SEO?',
      options: [
        'Usar títulos organizados',
        'Adicionar músicas automáticas',
        'Usar imagens gigantes',
        'Ocultar textos'
      ],
      answer: 'Usar títulos organizados'
    }
  ];

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    shuffleQuestions();
  }, []);

  const shuffleQuestions = () => {
    const shuffled = [...originalQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
  };

  const handleAnswer = (questionIndex, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option
    }));
  };

  const correctAnswers = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  const wrongAnswers = questions.length - correctAnswers;

  const percentage = Math.round(
    (correctAnswers / questions.length) * 100
  );

  const unanswered = questions.some(
    (_, index) => !answers[index]
  );

  const incorrectQuestions = questions.filter(
    (question, index) => answers[index] !== question.answer
  );

  const restartQuiz = () => {
    setAnswers({});
    setFinished(false);
    shuffleQuestions();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#111827] to-[#1e1b4b] text-white p-6 font-sans">

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">

          <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Front-end Quiz
          </h1>

          <p className="text-gray-300 text-lg">
            Teste seus conhecimentos em HTML, CSS e JavaScript.
          </p>

          {/* Barra de progresso */}
          <div className="w-full bg-white/10 rounded-full h-5 mt-8 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-500"
              style={{
                width: `${(Object.keys(answers).length / questions.length) * 100}%`
              }}
            />
          </div>

          <p className="mt-3 text-gray-400">
            {Object.keys(answers).length} de {questions.length} respondidas
          </p>
        </div>

        <div className="grid gap-8">

          {questions.map((q, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:scale-[1.01] transition-all duration-300"
            >

              <h2 className="text-2xl font-bold mb-6 text-violet-300">
                {index + 1}. {q.question}
              </h2>

              <div className="grid gap-4">

                {q.options.map((option, i) => {

                  const selected = answers[index] === option;

                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(index, option)}
                      className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-300 font-medium
                      
                      ${
                        selected
                          ? 'bg-gradient-to-r from-violet-600 to-cyan-600 border-cyan-300 scale-[1.02]'
                          : 'bg-[#111827] border-white/10 hover:bg-violet-500/30 hover:border-violet-300'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">

          {!finished ? (
            <button
              onClick={() => {
                if (!unanswered) {
                  setFinished(true);
                } else {
                  alert('Responda todas as perguntas antes de finalizar.');
                }
              }}
              className="px-10 py-4 rounded-2xl text-xl font-bold bg-gradient-to-r from-violet-500 to-cyan-500 hover:scale-105 transition-all shadow-2xl"
            >
              Ver Resultado
            </button>
          ) : (
            <div className="bg-white/10 border border-white/10 rounded-3xl p-10 max-w-4xl mx-auto shadow-2xl">

              <h2 className="text-5xl font-black text-cyan-300 mb-8">
                🎯 Resultado Final
              </h2>

              <div className="mb-10">

                <div className="text-7xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {percentage}%
                </div>

                <p className="text-gray-300 mt-2 text-lg">
                  de aproveitamento
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-green-300 mb-3">
                    ✅ Acertos
                  </h3>

                  <p className="text-6xl font-extrabold">
                    {correctAnswers}
                  </p>
                </div>

                <div className="bg-red-500/20 border border-red-400/30 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-red-300 mb-3">
                    ❌ Erros
                  </h3>

                  <p className="text-6xl font-extrabold">
                    {wrongAnswers}
                  </p>
                </div>
              </div>

              <div className="mt-8 text-lg text-gray-300">

                {correctAnswers >= 8
                  ? 'Excelente! Você domina muito bem os conceitos de Front-end.'
                  : correctAnswers >= 5
                  ? 'Muito bom! Você possui um bom conhecimento.'
                  : 'Continue praticando HTML, CSS e JavaScript.'}
              </div>

              {/* Perguntas erradas */}
              {incorrectQuestions.length > 0 && (
                <div className="mt-12 text-left">

                  <h3 className="text-3xl font-bold text-red-300 mb-6">
                    📚 Revise estas perguntas
                  </h3>

                  <div className="grid gap-6">

                    {incorrectQuestions.map((question, index) => (
                      <div
                        key={index}
                        className="bg-red-500/10 border border-red-400/20 rounded-2xl p-6"
                      >

                        <h4 className="text-xl font-bold mb-4">
                          {question.question}
                        </h4>

                        <p className="text-red-200 mb-2">
                          <span className="font-semibold">
                            Sua resposta:
                          </span>{' '}
                          {answers[questions.indexOf(question)]}
                        </p>

                        <p className="text-green-300">
                          <span className="font-semibold">
                            Resposta correta:
                          </span>{' '}
                          {question.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={restartQuiz}
                className="mt-10 px-8 py-4 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 hover:scale-105 transition-all font-bold text-lg"
              >
                🔄 Reiniciar Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}