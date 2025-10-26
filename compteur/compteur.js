compteur = 1;

const buttonElem = document.querySelectorAll("button");
const paraElem = document.querySelector("p");
const formElem = document.querySelector("form");

function changeCompteur(buttonValue) {
    console.log("Fonction changeCompteur bien appelée !")
    if (buttonValue.textContent === "+") {
        paraElem.textContent = parseInt(paraElem.textContent) + compteur;
    } else {
        paraElem.textContent = parseInt(paraElem.textContent) - compteur;
    };
};

function changeInt() {
    console.log("Fonction changeInt bien appelée !")
    const inputElem = document.getElementById("nb_initialise").value;
    if (/^-?\d+$/.test(inputElem)) {
        compteur = parseInt(inputElem);
    } else {
        alert("Assurez-vous d'avoir renseigné un nombre");
    };
};

for (const element of buttonElem) {
    element.addEventListener("click", (event) =>{
        console.log("Bouton cliqué !");
        changeCompteur(event.target);
    });
};

formElem.addEventListener("submit", (event) =>{
    console.log("Submit cliqué !")
    event.preventDefault();
    changeInt();
});