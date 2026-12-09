
const adicionarFilme = document.getElementById('adicionar');
const fundoBlur = document.querySelector('.overlay');
const paginaComplet = document.body;
const pagAdicionarFilme = document.querySelector('.adicionar-film');
const botaoSair = document.querySelector('.sair-add');
const salvarFilme = document.querySelector('.fomulario-film');
const botaoAssistido = document.querySelector('.filme-assistido');
const botaoNaoAssistido = document.querySelector('.filme-nao-assistido');
const catalogoDeFilmes = document.querySelector('.catalogo-filmes');

// Recupera os filmes adicionados anteriormente
let localFilmes = JSON.parse(localStorage.getItem('filmes')) || [];
let filmesOriginais = [];

// Recupera os filmes do JSON e os filmes do LocalStorage
fetch('data/data.json')
    .then(resposta => resposta.json())
    .then(dadosCompletos => {
        filmesOriginais = dadosCompletos;

        // Cria os cards dos filmes adicionados
        for (let todosOsCards of localFilmes) {
            complet(todosOsCards);
        }

        // Atualiza os indicadores com todas as fontes
        alterarInformacoes([...filmesOriginais, ...localFilmes]);
    })
    .catch(erro => console.error('Erro ao recuperar filmes:', erro));


// Abre o formulário
adicionarFilme.addEventListener('click', () => {
    fundoBlur.classList.remove('desativar');
    paginaComplet.classList.add('bloquear-scroll');
    pagAdicionarFilme.classList.remove('desativar');
});

// Fecha o formulário
botaoSair.addEventListener('click', () => {
    pagAdicionarFilme.style.animation = 'fecharModal 0.3s ease-in forwards';

    setTimeout(() => {
        fundoBlur.classList.add('desativar');
        pagAdicionarFilme.classList.add('desativar');

        pagAdicionarFilme.style.animation = '';

        paginaComplet.classList.remove('bloquear-scroll');
    }, 300);
});


// Salva um novo filme
salvarFilme.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const novoFilme = criarObjeto();

    // Se não tem novo filme, para aqui
    if (!novoFilme) return;

    localFilmes.push(novoFilme);

    // Cria somente o card novo
    complet(novoFilme);

    // Atualiza os indicadores
    alterarInformacoes([...filmesOriginais, ...localFilmes]);

    // Salva todos os filmes adicionados
    localStorage.setItem('filmes', JSON.stringify(localFilmes));

    // Fecha o formulário
    fundoBlur.classList.add('desativar');
    pagAdicionarFilme.classList.add('desativar');
    paginaComplet.classList.remove('bloquear-scroll');
});


function criarObjeto() {
    const titulo = document.getElementById('nome-filme-add');
    const gen = document.getElementById('filme-categoria');
    const generoEscolhido = gen.options[gen.selectedIndex].text;
    const conteudoEscolhido = document.getElementById('conteudo');
    const notaBase = document.getElementById('nota-filme');

    // Verifica se um estado foi selecionado
    let estadoEscolhido = '';

    if (botaoAssistido.classList.contains('conteudo-assistidos')) {
        estadoEscolhido = botaoAssistido.textContent.trim();
    } else if (botaoNaoAssistido.classList.contains('conteudo-assistidos')) {
        estadoEscolhido = botaoNaoAssistido.textContent.trim();
    }

    if (!estadoEscolhido) {
        alert('Selecione se o filme foi assistido ou não.');
        return null;
    }

    const arr = {};

    arr.titulo = titulo.value.charAt(0).toUpperCase() + titulo.value.slice(1);
    arr.modo = 'lancado';
    arr.genero = generoEscolhido;
    arr.conteudo = conteudoEscolhido.value;
    arr.estadoDoFilme = estadoEscolhido;
    arr.notaDoFilme = Number(notaBase.value);
    arr.poster = '';
    arr.modoHorizontal = false;
    arr.posterHorizontal = '';

    // Limpa os campos
    titulo.value = '';
    conteudoEscolhido.value = '';
    gen.value = '';
    notaBase.value = 5;

    // Retorna o objeto criado
    return arr;
}


// Seleciona Assistido
botaoAssistido.addEventListener('click', () => {
    botaoAssistido.ariaPressed = true;
    botaoNaoAssistido.ariaPressed = false;

    botaoNaoAssistido.classList.remove('conteudo-assistidos');
    botaoAssistido.classList.add('conteudo-assistidos');
});


// Seleciona Não Assistido
botaoNaoAssistido.addEventListener('click', () => {
    botaoNaoAssistido.ariaPressed = true;
    botaoAssistido.ariaPressed = false;

    botaoAssistido.classList.remove('conteudo-assistidos');
    botaoNaoAssistido.classList.add('conteudo-assistidos');
});

// BOTÕES
/* setTimeout(() => {
    const tdsCards = document.querySelectorAll('.catalogo-filmes article');

    tdsCards.forEach((cardsClicado) => {

        const botoesCardClicado = cardsClicado.querySelectorAll('.filme-acoes button');

        botoesCardClicado.forEach((botaoClicado) => {

            if (botaoClicado.classList.contains('delete')) {

                botaoClicado.addEventListener('click', () => {
                    cardsClicado.classList.add('desativar');
                });
            }
        })
    })
}, 1000); */