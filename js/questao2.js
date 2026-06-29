
let largura = Number(prompt("Digite a largura da parede em metros (4):"));
let altura = Number(prompt("Digite a altura da parede em metros (3):"));

let area = largura * altura;
let tinta = area / 2;

alert("Área da parede: " + area + " m²");
alert("Quantidade de tinta necessária: " + tinta + " litros");