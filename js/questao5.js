let lado1 = Number(prompt("Digite o primeiro lado (5):"));
let lado2 = Number(prompt("Digite o segundo lado (5):"));
let lado3 = Number(prompt("Digite o terceiro lado (3):"));

if (lado1 === lado2 && lado2 === lado3) {

    alert("Triângulo Equilátero");

} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {

    alert("Triângulo Isósceles");

} else {

    alert("Triângulo Escaleno");

}