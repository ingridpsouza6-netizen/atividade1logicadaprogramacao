let distancia = Number(prompt("Digite a distância em quilômetros (300):"));
let consumo = Number(prompt("Digite o consumo do veículo em km/l (12):"));
let preco = Number(prompt("Digite o preço do litro do combustível (6.50):"));

let litros = distancia / consumo;
let total = litros * preco;

alert("Combustível necessário: " + litros.toFixed(2) + " litros");
alert("Valor total: R$ " + total.toFixed(2));