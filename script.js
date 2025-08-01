console.log("Etch-A-Sketch script loaded");

const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");
const CONTAINER_SIZE = 960; // px

function createGrid(size) {
    container.innerHTML = "";
    const squareSize = CONTAINER_SIZE / size;
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.addEventListener("mouseover", () => {
            square.classList.add("colored");
        });
        container.appendChild(square);
    }
}

function promptGridSize() {
    let size = prompt("Combien de cases par ligne et colonne ? (max 100)", 16);
    if (size === null) return; // Annulé
    size = parseInt(size);
    if (isNaN(size) || size < 1) {
        alert("Veuillez entrer un nombre valide.");
        return;
    }
    if (size > 100) {
        alert("Trop de cases, maximum 100.");
        return;
    }
    createGrid(size);
}

resetBtn.addEventListener("click", promptGridSize);

// Grille initiale 16x16
createGrid(16);
