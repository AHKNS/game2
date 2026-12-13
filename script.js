let mode = document.querySelector("body");
let buton = document.querySelector("#mode");
let boxes = document.querySelectorAll(".C2")
let isdark = false;

buton.addEventListener("click", () => {
    if (isdark === false) {
        mode.setAttribute("id", "body");
        buton.innerHTML = "🔆"
        // mode.style.backgroundColor = "black";
        // mode.style.color = "white";
        isdark = true;
    } else {
        mode.setAttribute("id", "body1");
        buton.innerHTML = "🌙 "
        // mode.style.backgroundColor = "white";
        // mode.style.color = "black";
        isdark = false;
    }
});


let user_choice = document.querySelector("#user_box");
let comp_choice = document.querySelector("#comp_box");
let final_Result = document.querySelector("#result_Box");


//show computer and user choices

const userMove = (user_des) =>{

if (user_des === "rock") {
user_choice.innerHTML = "<img src='./images/rock.png' alt='Rock' class=' object-contain'>"

} else if(user_des === "paper"){
    
user_choice.innerHTML = "<img src='./images/paper.png' alt='Rock' class=''>"
} else{
user_choice.innerHTML = "<img src='./images/sci.png' alt='Rock' class=''>"

}
}


const compMove = (comp_des) => {
  
    if (comp_des === "rock") {
        comp_choice.innerHTML = "<img src='./images/rock.png' alt='Rock' class='object-contain'>";
    } else if (comp_des === "paper") {
        comp_choice.innerHTML = "<img src='./images/paper.png' alt='Paper' class='object-contain'>";
    } else {
        comp_choice.innerHTML = "<img src='./images/sci.png' alt='Scissors' class='object-contain'>";
    }
}


// score

let user = document.querySelector("#userScore");
let comp = document.querySelector("#compScore");
let userBox = document.querySelector("#usBox");
let compBox = document.querySelector("#csBox");


//result and score
const result = (winner) => {
    let userScore = Number(user.innerText) || 0;
    let compScore = Number(comp.innerText) || 0;

    if (winner === true) {
        userScore += 1;
        user.innerText = userScore;

        final_Result.innerHTML = "YOU WIN!";
        final_Result.style.color = "rgb(90, 240, 90)";
        user_choice.setAttribute("id", "box");
        comp_choice.removeAttribute("id");
    } else {
        compScore += 1;
        comp.innerText = compScore;

        final_Result.innerHTML = "OPPONENT WIN!";
        final_Result.style.color = "rgb(224, 85, 85)";
        comp_choice.setAttribute("id", "box1");
        user_choice.removeAttribute("id");
    }

    color(userScore, compScore);
}




let color = (user, comp) => {
    if (user > comp) {
        userBox.setAttribute("id", "box");
        compBox.removeAttribute("id");
    } else if (comp > user) {
        compBox.setAttribute("id", "box1");
        userBox.removeAttribute("id");
    } else {
        userBox.removeAttribute("id");
        compBox.removeAttribute("id");
    }

}




// computer logic
const comp_des = () => {
let des =["rock" , "paper" , "scissors"]

let guess = Math.floor(Math.random() * 3);
return des[guess];
};


const main = (player_dec) => {
let pd = player_dec;
let cd = comp_des();

if (cd === pd) {
    final_Result.innerHTML = "DRAW";
    final_Result.style.color = "blue";
    compMove(cd);
    userMove(pd);
    return;
}

let winner = true;
if (pd === "rock") {
    winner = cd === "paper" ? false : true;
} else if (pd === "paper") {
    winner = cd === "scissors" ? false : true;
} else if (pd === "scissors") {
    winner = cd === "rock" ? false : true;
}

  result(winner);
  compMove(cd);
  userMove(pd);

}


//user

    boxes.forEach(element => {
        element.addEventListener("click" ,() =>{
            const user_des = element.getAttribute("id");
            main(user_des);
            
            element.classList.add("active:border-green-400")
        });
         
    });

