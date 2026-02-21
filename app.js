let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let themeToggle = document.querySelector("#theme-toggle");
let themeButtons = document.querySelectorAll(".theme-options button");

let scoreOElement = document.querySelector("#scoreO");
let scoreXElement = document.querySelector("#scoreX");

let turnO = true;
let count = 0;
let scoreO = 0;
let scoreX = 0;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

const resetGame = () => {
    turnO = true;
    count = 0;
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
        box.style.backgroundColor = "";
    });
    msgContainer.classList.add("hide");
};

const showWinner = (winner, pattern) => {
    msg.innerText = `🎉 Winner is ${winner}`;
    msgContainer.classList.remove("hide");

    pattern.forEach(index => {
        boxes[index].style.backgroundColor = "#90ee90";
    });

    boxes.forEach(box => box.disabled = true);

    if(winner === "O"){
        scoreO++;
        scoreOElement.innerText = scoreO;
    } else {
        scoreX++;
        scoreXElement.innerText = scoreX;
    }
};

const showDraw = () => {
    msg.innerText = "😎 It's a Draw!";
    msgContainer.classList.remove("hide");
};

const checkWinner = () => {
    for(let pattern of winPatterns){
        let [a,b,c] = pattern;
        if(
            boxes[a].innerText &&
            boxes[a].innerText === boxes[b].innerText &&
            boxes[b].innerText === boxes[c].innerText
        ){
            showWinner(boxes[a].innerText, pattern);
            return true;
        }
    }
    return false;
};

boxes.forEach(box => {
    box.addEventListener("click", () => {

        box.innerText = turnO ? "O" : "X";
        turnO = !turnO;

        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count === 9 && !isWinner){
            showDraw();
        }
    });
});

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

/* Dark Mode */
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.innerText = "☀️ Light Mode";
    } else {
        themeToggle.innerText = "🌙 Dark Mode";
    }
});

/* Theme Switcher */
themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        let theme = button.dataset.theme;

        if(theme === "blue"){
            document.documentElement.style.setProperty('--bg-color','linear-gradient(135deg,#1e3c72,#2a5298)');
        }
        if(theme === "green"){
            document.documentElement.style.setProperty('--bg-color','linear-gradient(135deg,#11998e,#38ef7d)');
        }
        if(theme === "purple"){
            document.documentElement.style.setProperty('--bg-color','linear-gradient(135deg,#41295a,#2F0743)');
        }
    });
});
