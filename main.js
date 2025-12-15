const Clickbtn = document.querySelector("#Clickbtn");
let h1 = document.querySelector("#Amount");
const Resetbtn = document.querySelector("#Resetbtn");
let aantalKerenGeklicked = 0;
let score = document.querySelector("#Score");

function clickActie()
{
    aantalKerenGeklicked ++;
    h1.textContent = aantalKerenGeklicked + " Cookies";
    console.log("Geklikt")
}

function Reset()
{
    score.textContent = "Last Score: " + aantalKerenGeklicked;
    console.log("Last Score is: " + aantalKerenGeklicked);
    aantalKerenGeklicked = 0;
    h1.textContent = "0 Cookies";
    console.log("Cookies Reset");
}

Clickbtn.addEventListener("click", clickActie);
Resetbtn.addEventListener("click", Reset);

