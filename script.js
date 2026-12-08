
const box = document.getElementById("revealBox");
const revealedSocials = document.getElementById("revealedSocials");
const hello = document.getElementById("hello");
const footerSecret = document.getElementById("footerSecret");
const notification = document.getElementById("notification");
const terminalOverlay = document.getElementById("terminalOverlay");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const terminalForm = document.getElementById("terminalForm");
const closeTerminal = document.getElementById("closeTerminal");
const secretPage = document.getElementById("secretPage");

const ANALYTICS_URL = "https://max-analytics.hiimmax1.workers.dev";

fetch(`${ANALYTICS_URL}/track`, {
    method: "POST",
    mode: "cors",
    credentials: "omit",
    keepalive: true
}).catch(() => {});

box.addEventListener("click", () => {
    box.classList.add("disappearing");

    setTimeout(() => {
        box.hidden = true;
        revealedSocials.hidden = false;
    }, 400);
});

let notificationTimeout;

function showNotification(message) {
    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(notificationTimeout);

    notificationTimeout = setTimeout(() => {
        notification.classList.remove("show");
    }, 3500);
}

let helloClicked = false;

hello.addEventListener("click", () => {
    if (!helloClicked) {
        showNotification("the bottom of this page has something to say.");
        helloClicked = true;
    }
});

let footerClicks = 0;

footerSecret.addEventListener("click", () => {
    footerClicks++;

    if (footerClicks === 3) {
        showNotification("three keys open a door. CTRL + SHIFT + K.");
    }
});

document.addEventListener("keydown", (event) => {
    if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "k"
    ) {
        event.preventDefault();
        openTerminal();
    }

    if (event.key === "Escape") {
        closeTerminalWindow();
    }
});

function openTerminal() {
    terminalOverlay.hidden = false;
    terminalInput.value = "";
    terminalInput.focus();
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function closeTerminalWindow() {
    terminalOverlay.hidden = true;
}

closeTerminal.addEventListener("click", closeTerminalWindow);

let gameStarted = false;
let gameSolved = false;

function printLine(message) {
    const line = document.createElement("div");

    if (message.trim().toLowerCase() === "play" && !gameSolved) {
        const hint = document.createElement("span");
        hint.className = "play-hint";
        hint.textContent = "play";
        line.appendChild(hint);
    } else if (
        message.trim().toLowerCase() === "unlock ###" &&
        gameSolved
    ) {
        const hint = document.createElement("span");
        hint.className = "unlock-hint";
        hint.textContent = "unlock ###";
        line.appendChild(hint);
    } else {
        line.textContent = message;
    }

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

const commands = {
    help: [
        "available commands:",
        "help",
        "look",
        "status",
        "views",
        "play",
        "hint",
        "choose A / B / C",
        "unlock ###"
    ],

    look: [
        "nothing looks out of place.",
        "three boxes. three statements.",
        "only one statement tells the truth."
    ],

    status: [
        "system: online",
        "user: unknown",
        "location: unknown",
        "secrets: undiscovered"
    ]
};

async function showViews() {
    printLine(" ");
    printLine("MAX SITE ANALYTICS");
    printLine("------------------");
    printLine("connecting...");

    try {
        const response = await fetch(`${ANALYTICS_URL}/stats`, {
            method: "GET",
            mode: "cors",
            credentials: "omit",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Analytics unavailable");
        }

        const data = await response.json();

        terminalOutput.lastElementChild.remove();

        printLine(`unique visitors: ${data.uniqueVisitors}`);
        printLine(`total views:     ${data.totalViews}`);
    } catch {
        terminalOutput.lastElementChild.remove();
        printLine("analytics unavailable.");
        printLine("try again later.");
    }

    printLine(" ");
}

function startGame() {
    gameStarted = true;
    gameSolved = false;

    printLine(" ");
    printLine("================================");
    printLine("          THE LIAR'S ROOM");
    printLine("================================");
    printLine(" ");
    printLine("A key is hidden inside one of three boxes.");
    printLine("Each box has a statement written on it.");
    printLine("Exactly ONE statement is true.");
    printLine(" ");
    printLine("[A] The key is NOT in Box B.");
    printLine("[B] The key IS in Box B.");
    printLine("[C] The key is NOT in Box C.");
    printLine(" ");
    printLine("Which box contains the key?");
    printLine("Type: choose A, choose B, or choose C.");
    printLine("Type hint if you get stuck.");
    printLine(" ");
}

function chooseBox(choice) {
    if (!gameStarted) {
        printLine("you haven't started the game. type play.");
        return;
    }

    if (gameSolved) {
        printLine("you already solved this.");
        return;
    }

    if (!["A", "B", "C"].includes(choice)) {
        printLine("choose A, B, or C.");
        return;
    }

    if (choice === "C") {
        gameSolved = true;

        document.querySelectorAll(".play-hint").forEach(element => {
            element.classList.remove("play-hint");
        });

        printLine(" ");
        printLine("...");
        printLine(" ");
        printLine("CORRECT.");
        printLine("The key was inside Box C.");
        printLine("Only one statement was true.");
        printLine(" ");
        printLine("A new command has become available.");
        printLine(" ");
        printLine("unlock ###");
    } else {
        printLine(" ");
        printLine("INCORRECT.");
        printLine("That answer breaks the one-truth rule.");
        printLine("Try again.");
        printLine(" ");
    }
}

function showHint() {
    if (!gameStarted) {
        printLine("there is nothing to hint at yet. type play.");
        return;
    }

    if (gameSolved) {
        printLine("you already know the answer.");
        return;
    }

    printLine(" ");
    printLine("HINT:");
    printLine("Test each possible location for the key.");
    printLine("Count how many statements become true.");
    printLine("Only one location makes exactly one statement true.");
    printLine(" ");
}

terminalForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (!command) return;

    printLine("> " + command);

    if (command === "help") {
        commands.help.forEach(printLine);
    } else if (command === "look") {
        commands.look.forEach(printLine);
    } else if (command === "status") {
        commands.status.forEach(printLine);
    } else if (command === "views") {
        await showViews();
    } else if (command === "play") {
        startGame();
    } else if (command === "hint") {
        showHint();
    } else if (command.startsWith("choose ")) {
        const choice = command.slice(7).trim().toUpperCase();
        chooseBox(choice);
    } else if (command === "unlock max") {
        if (gameSolved) {
            printLine(" ");
            printLine("ACCESS GRANTED.");
            printLine("welcome back, max.");

            setTimeout(() => {
                terminalOverlay.hidden = true;
                secretPage.hidden = false;
            }, 900);
        } else {
            printLine("ACCESS DENIED.");
            printLine("you haven't earned the key yet.");
        }
    } else {
        printLine("unknown command. type help.");
    }

    terminalInput.value = "";
    terminalInput.focus();
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
});
