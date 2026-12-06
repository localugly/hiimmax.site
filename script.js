
const box = document.getElementById("revealBox");
const avatar = document.getElementById("avatar");
const footer = document.getElementById("footer");

const notification = document.getElementById("notification");

const terminalOverlay = document.getElementById("terminalOverlay");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");
const terminalForm = document.getElementById("terminalForm");

const secretPage = document.getElementById("secretPage");

let avatarClicks = 0;
let footerClicks = 0;
let notificationTimeout;

// Original click-to-reveal box

box.addEventListener("click", () => {
    box.classList.toggle("active");
});

// Notification system

function notify(message) {
    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(notificationTimeout);

    notificationTimeout = setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

// Secret 1: Click the avatar 5 times

avatar.addEventListener("click", () => {
    avatarClicks++;

    if (avatarClicks === 5) {
        notify("the first clue is at the bottom.");
        avatarClicks = 0;
    }
});

// Secret 2: Click the footer 3 times

footer.addEventListener("click", () => {
    footerClicks++;

    if (footerClicks === 3) {
        notify("the word is AFTERDARK. take it to the terminal.");
        footerClicks = 0;
    }
});

// Open terminal with CTRL + SHIFT + K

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
        closeTerminal();
        closeSecret();
    }
});

function openTerminal() {
    terminalOverlay.hidden = false;
    terminalInput.focus();
}

function closeTerminal() {
    terminalOverlay.hidden = true;
}

document.getElementById("closeTerminal")
    .addEventListener("click", closeTerminal);

// Terminal commands

terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (!command) return;

    terminalOutput.textContent += "\n> " + command + "\n";

    switch (command) {

        case "help":
            terminalOutput.textContent +=
                "Available commands:\n" +
                "help - show commands\n" +
                "look - look around\n" +
                "status - check status\n" +
                "unlock [password] - unlock something";
            break;

        case "look":
            terminalOutput.textContent +=
                "you already have everything you need.\n" +
                "look closer at the things you usually ignore.";
            break;

        case "status":
            terminalOutput.textContent +=
                "system: online\n" +
                "location: nowhere\n" +
                "secrets found: unknown";
            break;

        case "unlock afterdark":
            terminalOutput.textContent +=
                "access granted. welcome.";
            
            setTimeout(() => {
                closeTerminal();
                openSecret();
            }, 700);
            break;

        default:
            terminalOutput.textContent += "command not found.";
    }

    terminalInput.value = "";

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
});

// Secret page

function openSecret() {
    secretPage.hidden = false;
}

function closeSecret() {
    secretPage.hidden = true;
}

document.getElementById("closeSecret")
    .addEventListener("click", closeSecret);
