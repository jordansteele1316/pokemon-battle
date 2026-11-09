
const battleForm = document.getElementById("battle-form");
const pokemonOneInput = document.getElementById("pokemon-one");
const pokemonTwoInput = document.getElementById("pokemon-two");
const message = document.getElementById("message");
const battleLog = document.getElementById("battle-log");
const battleCount = document.getElementById("battle-count");
const clearAllButton = document.getElementById("clear-all");

let battles = [];

function getTotalStats(pokemon) {
    let total = 0;

    pokemon.stats.forEach(function(stat) {
        total += stat.base_stat;
    });

    return total;
}

function getPokemonTypes(pokemon) {
    let types = [];

    pokemon.types.forEach(function(type) {
        types.push(type.type.name);
    });

    return types.join(", ");
}

function createPokemonDisplay(pokemon, total, winner) {
    const container = document.createElement("div");
    container.className = "pokemon";

    const image = document.createElement("img");
    image.setAttribute("src", pokemon.sprites.front_default);
    image.setAttribute("alt", pokemon.name);

    const name = document.createElement("p");
    name.className = "pokemon-name";
    name.textContent = pokemon.name;

    if (winner) {
        name.style.color = "green";
    }

    const types = document.createElement("p");
    types.textContent = "Types: " + getPokemonTypes(pokemon);

    const stats = document.createElement("p");
    stats.textContent = "Total Stats: " + total;

    container.appendChild(image);
    container.appendChild(name);
    container.appendChild(types);
    container.appendChild(stats);

    return container;
}

function displayBattle(pokemonOne, pokemonTwo) {
    const totalOne = getTotalStats(pokemonOne);
    const totalTwo = getTotalStats(pokemonTwo);

    let result;
    let winnerOne = false;
    let winnerTwo = false;

    if (totalOne > totalTwo) {
        result = pokemonOne.name + " wins!";
        winnerOne = true;
    } else if (totalTwo > totalOne) {
        result = pokemonTwo.name + " wins!";
        winnerTwo = true;
    } else {
        result = "It's a tie!";
    }

    const card = document.createElement("div");
    card.className = "battle-card";

    const heading = document.createElement("h3");
    heading.className = "battle-result";
    heading.textContent = result;

    const pokemonContainer = document.createElement("div");
    pokemonContainer.className = "pokemon-container";

    const firstPokemon = createPokemonDisplay(
        pokemonOne,
        totalOne,
        winnerOne
    );

    const secondPokemon = createPokemonDisplay(
        pokemonTwo,
        totalTwo,
        winnerTwo
    );

    pokemonContainer.appendChild(firstPokemon);
    pokemonContainer.appendChild(secondPokemon);

    
    card.appendChild(heading);
    card.appendChild(pokemonContainer);

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";

    removeButton.addEventListener("click", function() {
        card.remove();

        battles = battles.filter(function(battle) {
            return battle !== card;
        });

        updateBattleCount();
    });

    card.appendChild(removeButton);

    battleLog.appendChild(card);

    battles.push(card);
    updateBattleCount();
    "remove button";

}

function updateBattleCount() {
    const count = battles.length;

    if (count === 1) {
        battleCount.textContent = count + " battle";
    } else {
        battleCount.textContent = count + " battles";
    }
}

battleForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const pokemonOne = pokemonOneInput.value.trim().toLowerCase();
    const pokemonTwo = pokemonTwoInput.value.trim().toLowerCase();

    message.textContent = "";

    if (pokemonOne === "" || pokemonTwo === "") {
        message.textContent = "Please enter both Pokemon names.";
        return;
    }

    if (pokemonOne === pokemonTwo) {
        message.textContent = "Please enter two different Pokemon.";
        return;
    }

    pokemonOneInput.value = "";
    pokemonTwoInput.value = "";

    try {
        const responseOne = await fetch(
            "https://pokeapi.co/api/v2/pokemon/" + pokemonOne
        );

        const responseTwo = await fetch(
            "https://pokeapi.co/api/v2/pokemon/" + pokemonTwo
        );

        if (!responseOne.ok) {
            message.textContent = pokemonOne + " could not be found.";
            return;
        }

        if (!responseTwo.ok) {
            message.textContent = pokemonTwo + " could not be found.";
            return;
        }

        const dataOne = await responseOne.json();
        const dataTwo = await responseTwo.json();

        displayBattle(dataOne, dataTwo);

        message.textContent = "";

    } catch (error) {
        message.textContent = "PokeAPI could not be reached.";
        console.error(error);
    }
});

clearAllButton.addEventListener("click", function() {
    battles = [];

    battleLog.textContent = "";

    message.textContent = "";

    updateBattleCount();
});

