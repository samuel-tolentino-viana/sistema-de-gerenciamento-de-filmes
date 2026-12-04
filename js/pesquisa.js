/* const nomes = ['Naruto', 'One Piece', 'Tokyo Revengers', 'Demon Slayer'];

const cardsPesquisa = nomes.filter((pesquisa) => pesquisa.toLowerCase().includes(input.value.toLowerCase())); */

const pesquisa = document.getElementById('nome-filme');
const filmes = document.querySelector('.catalogo-filmes');
const tdsGenFilme = document.getElementById('genero-do-filme');
const tdsStatsFilme =document.getElementById('status');

fetch('data/data.json')

    .then(resposta => {
        return resposta.json();
    })

    .then(dadosCompletos => {
        pesquisa.addEventListener('input', () => {
            let digitado = pesquisa.value;
            const cardsPesquisa = dadosCompletos.filter((itens) =>
                itens.titulo.toLowerCase().includes(digitado.toLowerCase())
            );

            tdsGenFilme.value = 'todos';
            tdsStatsFilme.value = 'todos';

            filmes.replaceChildren();
            for (let todosOsFilmes of cardsPesquisa) {
                complet(todosOsFilmes);
            };

            // console.log(filmes.childElementCount);

            if(filmes.childElementCount == 1) {
                filmes.classList.add('grid-unico');
            } else {
                filmes.classList.remove('grid-unico');
            }
        });
    })