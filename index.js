

var randomeNumber1 = Math.floor(Math.random()*6) + 1;
var ranrandomNumber2 = Math.floor(Math.random()*6) + 1;

document.querySelector(".img1").setAttricute("src", "images/dice" + randomeNumber1 + ".png");
document.querySelector(".img2").setAttricute("src", "images/dice" + ranrandomNumber2 + ".png");

if(randomeNumber1 > ranrandomNumber2){
    document.querySelector("h1").innerHTML = "Player 1 Wins!";
} else if(randomeNumber1 < ranrandomNumber2){
    document.querySelector("h1").innerHTML = "Player 2 Wins!";
} else {
    document.querySelector("h1").innerHTML = "Draw!";
}