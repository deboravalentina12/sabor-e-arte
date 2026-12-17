
const API = "https://www.themealdb.com/api/json/v1/1/";


async function verReceita(nome) {

    const modal = new bootstrap.Modal(
        document.getElementById("modalReceita")
    );

    const titulo = document.getElementById("tituloModal");
    const conteudo = document.getElementById("conteudoReceita");

    titulo.innerText = "Carregando receita...";
    conteudo.innerHTML = "<p>Buscando informações...</p>";

    modal.show();

    try {

        
        const resposta = await fetch(
            API + "search.php?s=" + encodeURIComponent(nome)
        );

        const dados = await resposta.json();

        if (!dados.meals) {
            conteudo.innerHTML =
                "<p>Não encontramos essa receita na API. Tente outra opção.</p>";

            titulo.innerText = "Receita não encontrada";
            return;
        }

        
        const receita = dados.meals[0];

        
        const respostaDetalhes = await fetch(
            API + "lookup.php?i=" + receita.idMeal
        );

        const dadosDetalhes = await respostaDetalhes.json();

        const detalhes = dadosDetalhes.meals[0];

        
        let ingredientes = "";

        for (let i = 1; i <= 20; i++) {

            const ingrediente = detalhes["strIngredient" + i];
            const quantidade = detalhes["strMeasure" + i];

            if (ingrediente && ingrediente.trim() !== "") {

                ingredientes += `
                    <li>${quantidade} ${ingrediente}</li>
                `;

            }

        }

        
        titulo.innerText = detalhes.strMeal;

        conteudo.innerHTML = `

            <img src="${detalhes.strMealThumb}"
                alt="${detalhes.strMeal}">

            <h6>Ingredientes</h6>

            <ul>
                ${ingredientes}
            </ul>

            <h6>Modo de preparo</h6>

            <p>${detalhes.strInstructions}</p>

        `;

    } catch (erro) {

        titulo.innerText = "Erro ao carregar";

        conteudo.innerHTML = `
            <p>Não foi possível carregar a receita.
            Verifique sua conexão e tente novamente.</p>
        `;

        console.log("Erro:", erro);

    }

}