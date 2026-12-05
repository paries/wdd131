const addPlayerButton = document.querySelector("#add-player");
const generateGameButton = document.querySelector("#generate-game");
const startOverButton = document.querySelector("#start-over");
const gamesInput = document.querySelector("#games");
const courtsInput = document.querySelector("#courts");
const noPlayersSpan = document.querySelector("#no-players");
const playersList = document.querySelector("#players-list"); 
const gamesContainer = document.querySelector("#games-container");
const rrInfoDiv = document.querySelector('#rr-info');
const addMessage = document.querySelector('#add-message');
const playerNameInput = document.querySelector("#player-name")
let players = [];
let games = 0;
let courts = 0;

let roundRobinsCreatedCnt = Number(window.localStorage.getItem("roundRobinsCreatedCnt")) || 0;
if (rrInfoDiv) {
    rrInfoDiv.textContent = `Round Robins created: ${roundRobinsCreatedCnt}`;
}

const isNameDuplicate = function (newName) {
    for (let i = 0; i < players.length; i++) {
        if (players[i].name.trim().toLowerCase() == newName.trim().toLowerCase() ) {
            return true;
        }
    }    
    return false;
}

const enableGenerateButton = function () {
    if (games > 0 && courts > 0) {
        generateGameButton.disabled = false;
    } else {
        generateGameButton.disabled = true;
    }    
}

const resetAssigned = function () {
    players.forEach((player, index, array) => {
        player.assigned = false;
    });
}

const getNextFour = function () {
    const available = [];
    for (let i = 0; i < players.length; i++) {
        if (!players[i].assigned) {
            available.push(i);
        }
    }

    for (let i = available.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [available[i], available[j]] = [available[j], available[i]];
    }

    const nextFour = available.slice(0, 4);
    return nextFour;
}

startOverButton.addEventListener("click", () => {
    players = [];
    games = 0;
    courts = 0;
    gamesContainer.innerHTML = "";
    gamesInput.value = 0;
    courtsInput.value = 0;
    playersList.innerHTML = ""
    noPlayersSpan.innerHTML = "No Players added yet";
    generateGameButton.classList.add("hidden");
    startOverButton.classList.add("hidden");
});

playerNameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault(); 
        addPlayerButton.click();
    }
});

addPlayerButton.addEventListener("click", () => {
    const newPlayer = playerNameInput.value.trim();
    if (newPlayer === "") return;
    if (isNameDuplicate(newPlayer)) {
        addMessage.textContent = "Please add more to the name. This name already exists";
        return;
    }
    if (addMessage.textContent) {
        addMessage.textContent = "";
    }

    const li = document.createElement("li");
    li.textContent = newPlayer;
    playersList.append(li);

    players.push({name: newPlayer});
    if (players.length > 0) {
        noPlayersSpan.innerHTML= "";
    }

    if (players.length > 3) {
        generateGameButton.classList.remove("hidden");
        enableGenerateButton();
    }

    playerNameInput.value = '';
});

generateGameButton.addEventListener("click", () => {
    roundRobinsCreatedCnt++;
    localStorage.setItem("roundRobinsCreatedCnt", roundRobinsCreatedCnt);
    rrInfoDiv.textContent = `Round Robins created: ${roundRobinsCreatedCnt}`;

    startOverButton.classList.remove("hidden");
    gamesContainer.innerHTML = "";
    for (let game = 0; game < games; game++){
        resetAssigned();
        for (let court = 0; court < courts; court++) {
            const nextFour = getNextFour();
            if (nextFour && nextFour.length == 4) {
                const h3 = document.createElement("h3");
                h3.textContent = `Game ${game + 1} - Court ${court + 1}`;
                const div = document.createElement("div");
                div.classList.add('players-container');

                const ul = document.createElement("ul");
                for (const playerIdx of nextFour) {
                    const li = document.createElement("li");
                    li.textContent = players[playerIdx].name;
                    ul.append(li);
                    players[playerIdx].assigned = true;
                }
                div.append(ul);
                gamesContainer.append(h3);
                gamesContainer.append(div);

            }    
        }
    }
    generateGameButton.disabled = true;
    
});

gamesInput.addEventListener('input', (event) => {
    games = Number(event.target.value);
    enableGenerateButton();

});
courtsInput.addEventListener('input', (event) => {
    courts = Number(event.target.value);

    enableGenerateButton();
});