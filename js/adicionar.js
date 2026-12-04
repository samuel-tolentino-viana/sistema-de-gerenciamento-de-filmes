const adicionarFilme = document.getElementById('adicionar');
const fundoBlur = document.querySelector('.overlay');
const paginaComplet = document.body;
const pagAdicionarFilme = document.querySelector('.adicionar-film');
const botaoSair = document.querySelector('.sair-add');
const salvarFilme = document.querySelector('.fomulario-film');
let localFilmes = [];

adicionarFilme.addEventListener('click', () => {
    fundoBlur.classList.remove('desativar');
    paginaComplet.classList.add('bloquear-scroll');
    pagAdicionarFilme.classList.remove('desativar');
});

botaoSair.addEventListener('click', () => {
    fundoBlur.classList.add('desativar');
    pagAdicionarFilme.classList.add('desativar');
    paginaComplet.classList.remove('bloquear-scroll');
});

salvarFilme.addEventListener('submit', (enveto) => {
    enveto.preventDefault();
    criarObjeto();
});

function criarObjeto() {
    const titulo = document.getElementById('nome-filme-add').value;
    const arr = {};
    arr.titulo = titulo.charAt(0).toUpperCase() + titulo.slice(1);
    console.log(arr);
};

/* 
ESPERADO NO OBJ
{
        "titulo": "Attack on Titans",
        "modo": "lancado",
        "genero": "Fantasia sombria",
        "conteudo": "anime",
        "estadoDoFilme": "Assistido",
        "notaDoFilme": 9.2,
        "poster": "./images/animes/vertical/attack-on-titans.png",
        "modoHorizontal": false,
        "posterHorizontal": "./images/animes/horizontal/attack-on-titans-horizontal.png"
    } 
*/