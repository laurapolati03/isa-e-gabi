const telaInicial = document.querySelector("#tela-inicial");
const telaMissao = document.querySelector("#tela-missao");
const telaInstrucoes = document.querySelector("#tela-instrucoes");
const telaJogo = document.querySelector("#tela-jogo");
const telaFinal = document.querySelector("#tela-final");
const telaGameOver = document.querySelector("#tela-game-over");

const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const epoca = document.querySelector("#epoca");
const tituloEpoca = document.querySelector("#titulo-epoca");
const numeroPergunta = document.querySelector("#numero-pergunta");
const contador = document.querySelector("#contador");
const barraProgresso = document.querySelector("#barra-progresso");
const indicadorEnergia = document.querySelector("#energia");
const caixaFeedback = document.querySelector("#caixa-feedback");
const tituloFeedback = document.querySelector("#titulo-feedback");
const textoFeedback = document.querySelector("#texto-feedback");
const botaoContinuar = document.querySelector("#botao-continuar");
const TOTAL = 15;

const perguntasPercursoA = [
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Conheça seu dinheiro",
        pergunta: "Qual é o primeiro passo para organizar as finanças?",
        alternativas: [
            { texto: "Anotar quanto entra e quanto sai.", correta: true, explicacao: "Conhecer receitas e despesas mostra para onde o dinheiro está indo." },
            { texto: "Comprar primeiro e conferir o saldo depois.", correta: false, explicacao: "Acompanhar o saldo evita gastos acima do que você pode pagar." },
            { texto: "Ignorar pequenas despesas.", correta: false, explicacao: "Pequenos gastos frequentes também afetam o orçamento." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Receitas e despesas",
        pergunta: "O que é uma receita no orçamento?",
        alternativas: [
            { texto: "Um valor que você recebe, como salário ou mesada.", correta: true, explicacao: "Receita é todo dinheiro que entra." },
            { texto: "Uma conta que precisa ser paga.", correta: false, explicacao: "Uma conta é uma despesa." },
            { texto: "Uma compra feita por impulso.", correta: false, explicacao: "Uma compra é um gasto, não uma receita." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Anote os gastos",
        pergunta: "Por que registrar as despesas do dia a dia?",
        alternativas: [
            { texto: "Para identificar hábitos e ajustar o orçamento.", correta: true, explicacao: "Os registros ajudam a perceber onde é possível economizar." },
            { texto: "Para gastar mais sem perceber.", correta: false, explicacao: "Acompanhar despesas ajuda a tomar decisões conscientes." },
            { texto: "Porque só despesas grandes importam.", correta: false, explicacao: "Gastos pequenos também podem somar bastante." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Necessidade ou desejo?",
        pergunta: "Antes de comprar algo não planejado, o que é melhor fazer?",
        alternativas: [
            { texto: "Pensar se é necessidade, se cabe no orçamento e se pode esperar.", correta: true, explicacao: "Uma pausa ajuda a evitar compras por impulso." },
            { texto: "Comprar imediatamente para não perder a oportunidade.", correta: false, explicacao: "Pressa pode levar a escolhas que prejudicam o orçamento." },
            { texto: "Usar crédito sem verificar as parcelas.", correta: false, explicacao: "É importante avaliar o custo total e as parcelas." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Orçamento mensal",
        pergunta: "O que um orçamento pessoal ajuda a fazer?",
        alternativas: [
            { texto: "Planejar o uso do dinheiro antes de gastar.", correta: true, explicacao: "Um orçamento distribui o dinheiro entre despesas, objetivos e reservas." },
            { texto: "Garantir que toda compra seja mais barata.", correta: false, explicacao: "O orçamento organiza escolhas, mas não define preços." },
            { texto: "Eliminar todas as despesas necessárias.", correta: false, explicacao: "Despesas essenciais continuam fazendo parte do planejamento." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Contas em dia",
        pergunta: "Qual hábito ajuda a evitar atrasos no pagamento de contas?",
        alternativas: [
            { texto: "Anotar vencimentos e reservar o valor para as contas.", correta: true, explicacao: "Um calendário e uma reserva facilitam o controle dos vencimentos." },
            { texto: "Esperar a cobrança chegar para lembrar.", correta: false, explicacao: "Lembretes antecipados ajudam a evitar esquecimentos." },
            { texto: "Pagar apenas quando sobrar dinheiro.", correta: false, explicacao: "Planejar os pagamentos com antecedência reduz o risco de atraso." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Gastos fixos e variáveis",
        pergunta: "Qual destes exemplos costuma ser uma despesa variável?",
        alternativas: [
            { texto: "O valor gasto com lazer ao longo do mês.", correta: true, explicacao: "Esse valor pode mudar de um mês para outro." },
            { texto: "Uma mensalidade com valor fixo.", correta: false, explicacao: "Uma mensalidade fixa tende a se repetir no mesmo valor." },
            { texto: "Uma parcela contratada com valor definido.", correta: false, explicacao: "A parcela costuma ter valor e prazo definidos." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Planeje as compras",
        pergunta: "Como uma lista de compras pode ajudar?",
        alternativas: [
            { texto: "Ajuda a priorizar o que é necessário e evitar excessos.", correta: true, explicacao: "A lista mantém o foco no que foi planejado." },
            { texto: "Faz com que qualquer compra seja indispensável.", correta: false, explicacao: "A lista é uma ferramenta; é importante revisar os itens." },
            { texto: "Substitui o acompanhamento do orçamento.", correta: false, explicacao: "A lista ajuda, mas deve ser usada junto com o orçamento." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Compare preços",
        pergunta: "Antes de comprar um produto, qual atitude pode evitar gastos desnecessários?",
        alternativas: [
            { texto: "Comparar preços, condições e necessidade da compra.", correta: true, explicacao: "Comparar opções ajuda a escolher com mais informação." },
            { texto: "Escolher sempre o primeiro anúncio.", correta: false, explicacao: "O primeiro anúncio nem sempre oferece a melhor opção." },
            { texto: "Considerar somente o valor da parcela.", correta: false, explicacao: "Confira também o preço total e possíveis encargos." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Saldo disponível",
        pergunta: "Seu saldo parece suficiente para uma compra. O que mais você deve conferir?",
        alternativas: [
            { texto: "Contas que ainda vencem e outros compromissos do mês.", correta: true, explicacao: "O saldo atual não mostra sozinho as despesas futuras." },
            { texto: "Apenas o limite do cartão.", correta: false, explicacao: "Limite de crédito não é dinheiro disponível no orçamento." },
            { texto: "Nada: saldo positivo significa que pode gastar tudo.", correta: false, explicacao: "É preciso reservar valores para compromissos e objetivos." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Compras por impulso",
        pergunta: "Uma forma de reduzir compras por impulso é:",
        alternativas: [
            { texto: "Esperar um tempo e rever se a compra cabe no plano.", correta: true, explicacao: "Esperar ajuda a decidir com calma e dentro do orçamento." },
            { texto: "Guardar os dados do cartão em todos os sites.", correta: false, explicacao: "Facilitar a compra não ajuda a avaliar se ela é necessária." },
            { texto: "Comprar porque o produto está em promoção.", correta: false, explicacao: "Promoção não é economia se a compra não era necessária." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Revise seu orçamento",
        pergunta: "Quando é útil revisar o orçamento?",
        alternativas: [
            { texto: "Regularmente e sempre que receitas ou despesas mudarem.", correta: true, explicacao: "Revisões mantêm o planejamento alinhado à realidade." },
            { texto: "Somente uma vez na vida.", correta: false, explicacao: "A situação financeira pode mudar com o tempo." },
            { texto: "Apenas depois de ficar sem dinheiro.", correta: false, explicacao: "Acompanhar antes permite corrigir o plano mais cedo." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Uso consciente do crédito",
        pergunta: "O que verificar antes de parcelar uma compra?",
        alternativas: [
            { texto: "O preço total, os juros e se as parcelas cabem no orçamento.", correta: true, explicacao: "Avaliar o custo completo ajuda a evitar endividamento." },
            { texto: "Somente se a primeira parcela é pequena.", correta: false, explicacao: "O valor total e as demais parcelas também importam." },
            { texto: "Se o limite do cartão está disponível.", correta: false, explicacao: "Ter limite não significa que a compra cabe no orçamento." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Despesas compartilhadas",
        pergunta: "Ao dividir uma despesa com outras pessoas, o que ajuda a manter a organização?",
        alternativas: [
            { texto: "Combinar valores, prazos e responsabilidades com clareza.", correta: true, explicacao: "Combinar os detalhes evita confusões e atrasos." },
            { texto: "Deixar que cada pessoa adivinhe quanto deve pagar.", correta: false, explicacao: "Valores e prazos devem ser comunicados claramente." },
            { texto: "Não registrar o que foi combinado.", correta: false, explicacao: "Um registro simples ajuda todos a acompanhar o combinado." }
        ]
    },
    {
        tema: "ORGANIZAÇÃO FINANCEIRA",
        titulo: "Missão cumprida",
        pergunta: "Qual atitude é a base de uma boa organização financeira?",
        alternativas: [
            { texto: "Acompanhar o dinheiro, planejar prioridades e revisar escolhas.", correta: true, explicacao: "Organização financeira é um hábito contínuo de planejar e acompanhar." },
            { texto: "Gastar todo o dinheiro assim que receber.", correta: false, explicacao: "Planejar antes de gastar ajuda a alcançar objetivos." },
            { texto: "Evitar olhar as contas e esperar que se resolvam.", correta: false, explicacao: "Acompanhar a situação permite agir com antecedência." }
        ]
    }
];

const perguntasPercursoB = [
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Metas possíveis",
        pergunta: "Como transformar um objetivo financeiro em uma meta mais clara?",
        alternativas: [
            { texto: "Definir o que quer alcançar, quanto custa e em quanto tempo.", correta: true, explicacao: "Uma meta clara facilita calcular os próximos passos." },
            { texto: "Esperar que o dinheiro apareça sem planejamento.", correta: false, explicacao: "Planejar valores e prazos torna o objetivo mais concreto." },
            { texto: "Escolher um prazo sem considerar a renda.", correta: false, explicacao: "O prazo deve ser realista para sua situação." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Prioridades",
        pergunta: "Você quer poupar para uma viagem, mas também tem contas essenciais. O que fazer?",
        alternativas: [
            { texto: "Priorizar necessidades e planejar uma quantia possível para a viagem.", correta: true, explicacao: "Equilibrar prioridades ajuda a avançar sem descuidar das contas." },
            { texto: "Deixar de pagar as contas para viajar mais cedo.", correta: false, explicacao: "Contas essenciais devem ser consideradas no planejamento." },
            { texto: "Desistir de qualquer objetivo para sempre.", correta: false, explicacao: "É possível ajustar prazo e valor para manter a meta viável." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Reserva para imprevistos",
        pergunta: "Para que serve uma reserva financeira?",
        alternativas: [
            { texto: "Ajudar a lidar com despesas inesperadas.", correta: true, explicacao: "Uma reserva pode oferecer apoio em emergências." },
            { texto: "Garantir lucro alto e imediato.", correta: false, explicacao: "A finalidade principal é segurança e disponibilidade, não lucro garantido." },
            { texto: "Pagar compras planejadas sem acompanhar o orçamento.", correta: false, explicacao: "A reserva para imprevistos deve ser distinta dos gastos planejados." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Comece aos poucos",
        pergunta: "Qual é uma forma realista de começar a formar uma reserva?",
        alternativas: [
            { texto: "Separar regularmente um valor que caiba no orçamento.", correta: true, explicacao: "Constância e um valor possível ajudam a criar o hábito." },
            { texto: "Guardar um valor que impeça pagar despesas básicas.", correta: false, explicacao: "A quantia poupada não deve comprometer necessidades essenciais." },
            { texto: "Esperar ter uma grande quantia para começar.", correta: false, explicacao: "Começar com pouco também pode ajudar a construir o hábito." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Prazo da meta",
        pergunta: "Uma meta custa R$ 600 e você pode guardar R$ 100 por mês. Sem considerar rendimentos, quanto tempo levará?",
        alternativas: [
            { texto: "6 meses.", correta: true, explicacao: "R$ 600 divididos por R$ 100 por mês equivalem a 6 meses." },
            { texto: "3 meses.", correta: false, explicacao: "Em 3 meses, guardando R$ 100 por mês, você terá R$ 300." },
            { texto: "12 meses.", correta: false, explicacao: "Em 12 meses, você guardaria R$ 1.200 nesse ritmo." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Mudanças no plano",
        pergunta: "Se sua renda diminuir, qual atitude é mais adequada?",
        alternativas: [
            { texto: "Rever despesas e ajustar metas e valores poupados.", correta: true, explicacao: "O plano deve acompanhar mudanças na renda." },
            { texto: "Manter todos os gastos sem verificar se cabem no orçamento.", correta: false, explicacao: "Reavaliar os gastos ajuda a evitar desequilíbrio." },
            { texto: "Recorrer automaticamente a um empréstimo.", correta: false, explicacao: "Antes de assumir uma dívida, avalie alternativas e custos." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Renda extra",
        pergunta: "Você recebeu um dinheiro extra. Como decidir o que fazer com ele?",
        alternativas: [
            { texto: "Revisar prioridades, dívidas e metas antes de distribuir o valor.", correta: true, explicacao: "Um plano evita que a renda extra desapareça sem atender prioridades." },
            { texto: "Gastar tudo imediatamente porque não estava previsto.", correta: false, explicacao: "Mesmo valores inesperados podem ser usados com intenção." },
            { texto: "Emprestar sem avaliar se poderá ficar sem esse dinheiro.", correta: false, explicacao: "Considere sua própria situação antes de assumir compromissos." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Dívidas",
        pergunta: "Ao organizar dívidas, qual informação é importante levantar?",
        alternativas: [
            { texto: "Saldo, juros, parcelas e vencimentos de cada dívida.", correta: true, explicacao: "Esses dados permitem comparar custos e priorizar pagamentos." },
            { texto: "Somente o nome da empresa credora.", correta: false, explicacao: "É preciso conhecer valores, custos e prazos." },
            { texto: "Apenas o valor da parcela mais baixa.", correta: false, explicacao: "Juros, saldo total e vencimentos também são importantes." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Cuidado com promessas",
        pergunta: "Uma oferta promete retorno alto e garantido em pouco tempo. O que fazer?",
        alternativas: [
            { texto: "Pesquisar a empresa, entender os riscos e desconfiar de garantias irreais.", correta: true, explicacao: "Promessas de ganho garantido e rápido merecem cautela e verificação." },
            { texto: "Investir todo o dinheiro sem pesquisar.", correta: false, explicacao: "Pesquise antes e nunca arrisque valores sem entender o produto." },
            { texto: "Pedir emprestado para aproveitar a oportunidade.", correta: false, explicacao: "Endividar-se para uma oferta não verificada pode aumentar os riscos." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Pesquisar antes de contratar",
        pergunta: "Antes de contratar um serviço financeiro, é importante:",
        alternativas: [
            { texto: "Ler as condições, taxas e regras de cancelamento.", correta: true, explicacao: "Conhecer as condições evita surpresas e custos inesperados." },
            { texto: "Aceitar sem ler porque a oferta termina hoje.", correta: false, explicacao: "Pressa não substitui a leitura e a comparação das condições." },
            { texto: "Compartilhar senhas para receber ajuda.", correta: false, explicacao: "Senhas e códigos pessoais não devem ser compartilhados." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Objetivo de longo prazo",
        pergunta: "Uma meta de longo prazo parece difícil. O que pode ajudar?",
        alternativas: [
            { texto: "Dividi-la em etapas menores e acompanhar o progresso.", correta: true, explicacao: "Etapas menores deixam o avanço mais visível e ajustável." },
            { texto: "Desistir sem avaliar outras possibilidades.", correta: false, explicacao: "Ajustar prazo ou valor pode tornar a meta mais alcançável." },
            { texto: "Usar crédito caro para alcançar a meta imediatamente.", correta: false, explicacao: "Crédito caro pode tornar o objetivo muito mais custoso." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Inflação e preços",
        pergunta: "Por que comparar preços ao longo do tempo pode ser útil?",
        alternativas: [
            { texto: "Para perceber mudanças no custo e ajustar o planejamento.", correta: true, explicacao: "Acompanhar preços ajuda a atualizar metas e escolhas." },
            { texto: "Porque os preços nunca mudam.", correta: false, explicacao: "Preços podem mudar e afetar o poder de compra." },
            { texto: "Para garantir que todo produto ficará mais barato.", correta: false, explicacao: "Comparar ajuda a decidir, mas não garante redução de preço." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Objetivos em família",
        pergunta: "Como uma família pode planejar uma meta em conjunto?",
        alternativas: [
            { texto: "Conversar sobre prioridades, valores e contribuições possíveis.", correta: true, explicacao: "Um acordo claro considera a realidade e a participação de todos." },
            { texto: "Impor o mesmo valor para todos sem conversar.", correta: false, explicacao: "As contribuições devem considerar as possibilidades de cada pessoa." },
            { texto: "Evitar falar sobre dinheiro e esperar que a meta aconteça.", correta: false, explicacao: "Conversar e acompanhar o plano ajuda a alcançar objetivos comuns." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Acompanhe o progresso",
        pergunta: "Qual é uma boa forma de acompanhar uma meta de economia?",
        alternativas: [
            { texto: "Registrar quanto já foi guardado e revisar o plano periodicamente.", correta: true, explicacao: "Acompanhar o progresso permite comemorar avanços e ajustar o ritmo." },
            { texto: "Conferir somente no fim do prazo.", correta: false, explicacao: "Revisões periódicas ajudam a perceber dificuldades mais cedo." },
            { texto: "Mudar o valor da meta toda semana sem motivo.", correta: false, explicacao: "Mudanças devem ser feitas com base na situação e nas prioridades." }
        ]
    },
    {
        tema: "PLANEJAMENTO FINANCEIRO",
        titulo: "Missão cumprida",
        pergunta: "O que torna um planejamento financeiro mais sustentável?",
        alternativas: [
            { texto: "Metas realistas, acompanhamento e ajustes quando necessário.", correta: true, explicacao: "Um bom plano é possível de manter e pode mudar com a vida." },
            { texto: "Regras impossíveis de seguir e sem revisão.", correta: false, explicacao: "Planos rígidos e irreais tendem a não funcionar por muito tempo." },
            { texto: "Ignorar imprevistos e gastar sem acompanhar.", correta: false, explicacao: "Acompanhar e se preparar para mudanças fortalece o planejamento." }
        ]
    }
];

let perguntasAtuais = perguntasPercursoA;
let perguntaAtual = 0;
let pontuacao = 0;
let energia = 100;
let respondeu = false;

function mostrarTela(telaEscolhida) {
    document.querySelectorAll(".tela").forEach(tela => {
        tela.classList.remove("ativa");
    });

    telaEscolhida.classList.add("ativa");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function atualizarEnergia() {
    indicadorEnergia.textContent = `ENERGIA ${energia}%`;
    indicadorEnergia.setAttribute("aria-label", `Energia: ${energia}%`);
}

function iniciarJogo() {
    perguntaAtual = 0;
    pontuacao = 0;
    energia = 100;
    atualizarEnergia();
    mostrarTela(telaJogo);
    mostrarPergunta();
}

function mostrarPergunta() {
    const pergunta = perguntasAtuais[perguntaAtual];
    respondeu = false;
    caixaFeedback.hidden = true;
    caixaAlternativas.replaceChildren();

    epoca.textContent = pergunta.tema;
    tituloEpoca.textContent = pergunta.titulo;
    caixaPerguntas.textContent = pergunta.pergunta;
    contador.textContent = `DESAFIO ${String(perguntaAtual + 1).padStart(2, "0")}`;
    numeroPergunta.textContent = `PERGUNTA ${perguntaAtual + 1} DE ${TOTAL}`;
    barraProgresso.style.width = `${(perguntaAtual / TOTAL) * 100}%`;
    barraProgresso.setAttribute("aria-valuenow", String(perguntaAtual));

    pergunta.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "botao alternativa";
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => responder(alternativa, botao));
        caixaAlternativas.appendChild(botao);
    });
}

function responder(alternativaEscolhida, botaoEscolhido) {
    if (respondeu) return;
    respondeu = true;

    caixaAlternativas.querySelectorAll("button").forEach(botao => {
        botao.disabled = true;
    });

    if (alternativaEscolhida.correta) {
        pontuacao += 1;
        energia = Math.min(100, energia + 10);
        tituloFeedback.textContent = "Boa escolha!";
        tituloFeedback.className = "feedback-correto";
        botaoEscolhido.classList.add("resposta-correta");
    } else {
        energia = Math.max(0, energia - 25);
        tituloFeedback.textContent = "Vamos aprender com essa escolha.";
        tituloFeedback.className = "feedback-incorreto";
        botaoEscolhido.classList.add("resposta-incorreta");
        caixaAlternativas.querySelectorAll("button").forEach(botao => {
            if (perguntasAtuais[perguntaAtual].alternativas.find(item => item.texto === botao.textContent)?.correta) {
                botao.classList.add("resposta-correta");
            }
        });
    }

    atualizarEnergia();
    textoFeedback.textContent = alternativaEscolhida.explicacao;
    caixaFeedback.hidden = false;
    botaoContinuar.textContent = perguntaAtual === TOTAL - 1
        ? "VER RESULTADO"
        : "PRÓXIMO DESAFIO →";
}

function encerrarJogo() {
    document.querySelector("#pontuacao-final").textContent = `${pontuacao}/${TOTAL}`;
    document.querySelector("#titulo-final").textContent = pontuacao >= 12
        ? "Planejamento nota 10!"
        : "Missão concluída!";
    document.querySelector("#mensagem-final").textContent = pontuacao >= 12
        ? "Você demonstrou ótimos hábitos para planejar e organizar seu dinheiro. Continue acompanhando suas metas!"
        : "Cada escolha é uma oportunidade de aprender. Continue praticando o planejamento e a organização financeira!";
    barraProgresso.style.width = "100%";
    barraProgresso.setAttribute("aria-valuenow", String(TOTAL));
    mostrarTela(telaFinal);
}

document.querySelector("#botao-iniciar").addEventListener("click", () => mostrarTela(telaMissao));
document.querySelector("#botao-como-jogar").addEventListener("click", () => mostrarTela(telaInstrucoes));
document.querySelector("#botao-voltar").addEventListener("click", () => mostrarTela(telaInicial));
document.querySelector("#botao-cancelar-missao").addEventListener("click", () => mostrarTela(telaInicial));
document.querySelector("#botao-comecar-missao").addEventListener("click", iniciarJogo);
document.querySelector("#botao-reiniciar").addEventListener("click", iniciarJogo);
document.querySelector("#botao-inicio-final").addEventListener("click", () => mostrarTela(telaInicial));
document.querySelector("#botao-inicio-game-over").addEventListener("click", iniciarJogo);

document.querySelectorAll("[data-percurso]").forEach(botao => {
    botao.addEventListener("click", () => {
        perguntasAtuais = botao.dataset.percurso === "B" ? perguntasPercursoB : perguntasPercursoA;
        document.querySelectorAll("[data-percurso]").forEach(opcao => {
            opcao.classList.toggle("percurso-selecionado", opcao === botao);
            opcao.setAttribute("aria-pressed", String(opcao === botao));
        });
    });
});

botaoContinuar.addEventListener("click", () => {
    if (energia === 0) {
        document.querySelector("#pontuacao-game-over").textContent = `${pontuacao}/${TOTAL}`;
        document.querySelector("#mensagem-game-over").textContent =
            `Sua energia chegou a zero após ${perguntaAtual + 1} desafios. Reveja as dicas e tente novamente!`;
        mostrarTela(telaGameOver);
        return;
    }

    if (perguntaAtual === TOTAL - 1) {
        encerrarJogo();
        return;
    }

    perguntaAtual += 1;
    mostrarPergunta();
});

atualizarEnergia();
