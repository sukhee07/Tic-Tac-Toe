let boxes = document.querySelectorAll(".box");
let turnX = true;
let winner = document.querySelector("h2");

let reset = document.querySelector(".rstbtn");
let newbtn = document.querySelector(".newbtn");

const winnerPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach(function (box) {
    box.addEventListener("click", function () {
        if (turnX) {
            box.innerHTML = "<h1>X</h1>";
            turnX = false;
        } else {
            box.innerHTML = "<h1>O</h1>";
            turnX = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

const checkWinner = () => {
    for (let pattern of winnerPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                winner.style.visibility = "visible";
                winner.innerText = pos1 + " Wins";
                disableBox();
            }
        }
    }
};

let disableBox = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

let enableBox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const resetGame = () => {
    turnX = true;
    winner.innerText = "";
    winner.style.visibility = "hidden";
    enableBox();
};

reset.addEventListener("click", resetGame);
newbtn.addEventListener("click", resetGame);
