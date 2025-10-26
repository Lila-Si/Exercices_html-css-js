console.log("Hello World")

const motAppli = "Bonjour"
let motUser = prompt("Entrez le mot : " + motAppli)

switch (motUser) {
    case motAppli:
        console.log("Bravo !")
        break
    case "Gredin":
        console.log("Soyez Gentil !")
        break
    case "Mécréant":
        console.log("Soyez Gentil !")
        break
    case "Vilain":
        console.log("Soyez Gentil !")
        break
    default:
        console.log("Vous avez fait une erreur de frappe.")
}

function messageScore(score, nbQuestions) {
    let message = 'Votre score est de ' + score + ' sur ' + nbQuestions
    return message
}