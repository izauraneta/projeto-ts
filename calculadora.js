var prompt = require("prompt-sync")({ sigint: true });
var n1 = Number(prompt("Nota 1:"));
var n2 = Number(prompt("Nota 2:"));
var media = (n1 + n2) / 2;
console.log("Média:", media);
if (media >= 6) {
    console.log("Aluno APROVADO!");
}
else {
    console.log("Aluno REPROVADO!");
}
