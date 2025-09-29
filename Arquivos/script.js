class Personagem {
    constructor(nome) {
        this.nome = nome;
        this.pontuacao = 0;
    }
}

class Pergunta {
    constructor(texto, alternativas) {
        this.texto = texto;
        this.alternativas = alternativas;
    }
}

const personagens = [
    new Personagem("Cleiton"),
    new Personagem("Jorginha"),
    new Personagem("Arlindo")
];

const perguntas = [
    new Pergunta("Qual é o seu passatempo favorito?", [
        { texto: "Treinar com armas", pontos: [3, 1, 0] },
        { texto: "Competir em batalhas justas", pontos: [1, 3, 0] },
        { texto: "Estudar feitiços antigos", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Qual dessas qualidades você mais valoriza?", [
        { texto: "Coragem", pontos: [3, 2, 0] },
        { texto: "Honra", pontos: [1, 3, 0] },
        { texto: "Sabedoria", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Onde você preferiria viver?", [
        { texto: "Um castelo antigo", pontos: [3, 1, 0] },
        { texto: "Um campo de treinamento", pontos: [1, 3, 0] },
        { texto: "Uma torre mágica", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Qual arma você escolheria?", [
        { texto: "Espada", pontos: [3, 1, 0] },
        { texto: "Lança", pontos: [1, 3, 0] },
        { texto: "Cajado mágico", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Se tivesse um poder, qual seria?", [
        { texto: "Força sobre-humana", pontos: [3, 1, 0] },
        { texto: "Velocidade em combate", pontos: [1, 3, 0] },
        { texto: "Magia sombria", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Qual desses animais seria seu companheiro?", [
        { texto: "Dragão", pontos: [3, 1, 0] },
        { texto: "Lobo", pontos: [1, 3, 0] },
        { texto: "Corvo", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Como você enfrenta os problemas?", [
        { texto: "Lutando de frente", pontos: [3, 1, 0] },
        { texto: "Com disciplina e tática", pontos: [1, 3, 0] },
        { texto: "Usando magia e estratégia", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Qual destes lugares você protegeria primeiro?", [
        { texto: "O reino", pontos: [3, 1, 0] },
        { texto: "O campo de batalha", pontos: [1, 3, 0] },
        { texto: "Os segredos mágicos", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Como você lida com aliados?", [
        { texto: "Liderando com firmeza", pontos: [3, 1, 0] },
        { texto: "Trabalhando em equipe", pontos: [1, 3, 0] },
        { texto: "Mantendo distância", pontos: [0, 0, 3] }
    ]),
    new Pergunta("Qual é o seu maior objetivo?", [
        { texto: "Proteger todos", pontos: [3, 1, 0] },
        { texto: "Ser lembrado como herói", pontos: [1, 3, 0] },
        { texto: "Buscar poder e conhecimento", pontos: [0, 0, 3] }
    ])
];

function calcularResultado(respostas) {
    personagens.forEach(p => p.pontuacao = 0);
    respostas.forEach((resposta, i) => {
        const pontos = perguntas[i].alternativas[resposta].pontos;
        personagens.forEach((personagem, idx) => {
            personagem.pontuacao += pontos[idx];
        });
    });
    let vencedor = personagens[0];
    personagens.forEach(p => {
        if (p.pontuacao > vencedor.pontuacao) {
            vencedor = p;
        }
    });
    return vencedor;
}

document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
    if (!form) return;

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const respostas = [];
        let todasRespondidas = true;

        for (let i = 1; i <= perguntas.length; i++) {
            const selecionada = form.querySelector(`input[name="q${i}"]:checked`);
            if (selecionada) {
                respostas.push(["a", "b", "c"].indexOf(selecionada.value));
            } else {
                todasRespondidas = false;
                break; 
            }
        }

      
        if (!todasRespondidas) {
            alert("Por favor, responda todas as perguntas antes de enviar!");
            return;
        }

    
        const vencedor = calcularResultado(respostas);
        const infoPersonagens = {
            "Cleiton": { 
                descricao: "O Guardião da Espada Eterna: guerreiro de 1000 anos, empunha a espada mágica capaz de cortar até a escuridão.", 
                imagem: "imgs/cleiton.jpeg" 
            },
            "Jorginha": { 
                descricao: "A Lançadora Celestial: guerreira abençoada pelos deuses com precisão e coragem.", 
                imagem: "imgs/jorginha.jpeg" 
            },
            "Arlindo": { 
                descricao: "O Mago Sombrio: feiticeiro milenar, mestre das magias proibidas e dos segredos ocultos.", 
                imagem: "imgs/arlindo.jpeg" 
            }
        };

        document.getElementById("nome-personagem").textContent = vencedor.nome;
        document.getElementById("descricao-personagem").textContent = infoPersonagens[vencedor.nome].descricao;
        document.getElementById("imagem-personagem").src = infoPersonagens[vencedor.nome].imagem;
        document.getElementById("pontuacao-personagem").textContent = `Pontuação: ${vencedor.pontuacao} pontos`;
        form.style.display = "none";
        document.getElementById("resultado").style.display = "block";
    });
});