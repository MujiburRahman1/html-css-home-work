// let btn1 = document.querySelector("#gray");
// let btn2 = document.querySelector("#green");
// let btn3 = document.querySelector("#blue");
// let btn4 = document.querySelector("#yellow");
let body = document.querySelector("body");


// first method
// btn1.addEventListener("click",changeBgColorGray);
// btn2.addEventListener("click",changeBgColorGreen);
// btn3.addEventListener("click",changeBgColorBlue);
// btn4.addEventListener("click",changeBgColorYellow);


// function changeBgColorGray() {
//     body.style.backgroundColor = "gray";


// }
// function changeBgColorGreen() {
//     body.style.backgroundColor = "green";


// }
// function changeBgColorBlue() {
//     body.style.backgroundColor = "blue";


// }
// function changeBgColorYellow() {
//     body.style.backgroundColor = "yellow";


// }

// 2nd method
let buttons = document.querySelectorAll("button");

// for(let i = 0; i < buttons.length;i++) {
//     if(i ==0) {
//         buttons[i].addEventListener("click",function (params) {
//             changeBgColor("gray")
//         })
//     }
//     if(i ==1) {
//         buttons[i].addEventListener("click",function (params) {
//             changeBgColor("green")
//         })
//     }
//     if(i ==2) {
//         buttons[i].addEventListener("click",function (params) {
//             changeBgColor("blue")
//         })
//     }
//     if(i ==3) {
//         buttons[i].addEventListener("click",function (params) {
//             changeBgColor("yellow")
//         })
//     }
    
// }
// function changeBgColor(color) {
//     body.style.backgroundColor = color;
// }

// 3rd method

function changeBodyBG(color) {
    body.style.backgroundColor = color;
}