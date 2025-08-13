let boxes = document.querySelectorAll(".box");
let container = document.querySelector(".container");
let reset = document.querySelector(".reset");
let newbtn = document.querySelector(".new");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let count = 0;
let turnX = true;
let winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if(turnX == true) {
      box.innerText = "X";
      box.style.color = "red";
      turnX = false;
    } else {
      box.innerText = "O";
      box.style.color = "blue";
      turnX = true; 
    }
    box.disabled = true;
    count++;
    let iswinner = checkWinner();
    if(count == 9 && !iswinner) {
      gamedraw();
    }
  });
})



const disableBtn = () => {
  for(let box of boxes) {
    box.disabled = true;
  }
}

const enableBtn = () => {
  for(let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
}

const gamedraw = () => {
  msgContainer.classList.remove("hide");
  msg.innerText = "Game is a Draw";
}

const checkWinner = () => {
  for(let pattern of winPattern) {
      let posVal1 = boxes[pattern[0]].innerText;
      let posVal2 = boxes[pattern[1]].innerText;
      let posVal3 = boxes[pattern[2]].innerText;

      if(posVal1 != "" && posVal2 != "" && posVal3 != "")
      {
        if(posVal1 === posVal2 && posVal2 === posVal3)
        {
          msgContainer.classList.remove("hide");
          msg.innerText = `WINNER is ${posVal1}`;
          disableBtn();
        }
      }
  }
}

const resetbtn = () => {
  turnX = true;
  enableBtn();
  msgContainer.classList.add("hide");
  count = 0;
}

reset.addEventListener("click",resetbtn);
newbtn.addEventListener("click",resetbtn);