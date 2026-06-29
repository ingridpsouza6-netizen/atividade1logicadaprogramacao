let nome = prompt("Digite o nome do aluno:");

let nota1 = Number(prompt("Digite a primeira nota (8):"));
let nota2 = Number(prompt("Digite a segunda nota (7):"));
let nota3 = Number(prompt("Digite a terceira nota (9):"));

let media = (nota1 + nota2 + nota3) / 3;

if (media >= 6) {

    alert("Aluno: " + nome + "\nMédia: " + media.toFixed(2) + "\nAprovado");

} else {

    alert("Aluno: " + nome + "\nMédia: " + media.toFixed(2) + "\nReprovado");

}