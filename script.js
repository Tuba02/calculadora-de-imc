// Pega o botão
const botao = document.getElementById("btnCalcular");

botao.addEventListener("click", function() {

    // Captura valores
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (!peso || !altura) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Calcula IMC
    const imc = peso / (altura * altura);

    // Mostra valor
    document.getElementById("valorIMC").innerText =
        "Seu IMC é: " + imc.toFixed(2);

    // Classificação
    let classificacaoTexto = "";

    if (imc < 18.5) {
        classificacaoTexto = "Abaixo do peso";
    } else if (imc < 24.9) {
        classificacaoTexto = "Peso normal";
    } else if (imc < 29.9) {
        classificacaoTexto = "Sobrepeso";
    } else {
        classificacaoTexto = "Obesidade";
    }

    document.getElementById("classificacao").innerText =
        "Classificação: " + classificacaoTexto;
});
