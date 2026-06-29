    let nome = prompt("Digite o nome do paciente:");

let peso = Number(prompt("Digite o peso em kg (60):"));
let altura = Number(prompt("Digite a altura em metros (1.65):"));

let imc = peso / (altura * altura);

if (imc < 20) {

    alert("Paciente: " + nome + "\nIMC: " + imc.toFixed(2) + "\nFaixa de risco: Abaixo do peso");

} else if (imc >= 20 && imc < 25) {

    alert("Paciente: " + nome + "\nIMC: " + imc.toFixed(2) + "\nFaixa de risco: Normal");

} else if (imc >= 25 && imc < 30) {

    alert("Paciente: " + nome + "\nIMC: " + imc.toFixed(2) + "\nFaixa de risco: Excesso de peso");

} else if (imc >= 30 && imc < 35) {

    alert("Paciente: " + nome + "\nIMC: " + imc.toFixed(2) + "\nFaixa de risco: Obesidade");

} else {

    alert("Paciente: " + nome + "\nIMC: " + imc.toFixed(2) + "\nFaixa de risco: Obesidade mórbida");

}