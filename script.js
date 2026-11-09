
const battleForm = document.getElementById("battle-form");
const pokemonOneInput = document.getElementById("pokemon-one");
const pokemonTwoInput = document.getElementById("pokemon-two");
const message = document.getElementById("message");
const battleLog = document.getElementById("battle-log");
const battleCount = document.getElementById("battle-count");
const clearAllButton = document.getElementById("clear-all");

let battles = [];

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

        console.log(dataOne);
        console.log(dataTwo);

        console.log("Both Pokemon were found!");

    } catch (error) {
        message.textContent = "PokeAPI could not be reached.";
        console.error(error);
    }
});
