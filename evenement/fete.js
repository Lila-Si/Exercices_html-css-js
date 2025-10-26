/* Texte rajouté */

let motUser = prompt("Quelle est la chose à fêter ?");

let para = document.createElement("p");

para.innerHTML = motUser;

let content = document.querySelector("div.mot_user");

content.appendChild(para);