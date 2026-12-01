//variavel dos elementos da calculadora
let visor = document.getElementById("visor");
let historico = document.getElementById("historico");
let botaoLimpar = document.getElementById("limpar");
let botaoIgual = document.getElementById ("igual");

let botoesNumero = document.querySelectorAll(".numero");
let botoesOperador = document.querySelectorAll(".operador");

//variaveis de controle
let primeiroNumero = null;      //numero antes do operador
let operador = null;           // + - * /
let novoNumero = true;          //o proximo digito começa um novo numero


//Função para digitar os numeros
function digitar (valor)
{
    if (valor === "." && !novoNumero && visor.value.includes (".")) {  //& significa o E 
        return;  //ja tem ponto ignora
    }

    if (novoNumero){
        if (valor ===".") {
             visor.value = "0.";   //substitui o que estava no valor
        }
        else {
            visor.value = valor;
        } 
        novoNumero = false;

        } else {
        visor.value +=valor;  //pega o que ja tem adicionando com o novo
    }
}

//Funçao escolher o tipo da operação
function escolherOperador (op)
{
    primeiroNumero = Number(visor.value);
    operador = op;
    novoNumero = true;
}

// funçao para calcular as operações
function calcular()
{
    if(operador === null) {
        return;  //nada para calcular
    }

    let segundoNumero = Number(visor.value);
    let resultado;

    switch (operador){

        case "+" :
            resultado = primeiroNumero + segundoNumero; console.log(operador);
            break;
        case "-":
            resultado = primeiroNumero - segundoNumero;
            break;

        case "*":
            resultado = primeiroNumero * segundoNumero;
            break;

        case "/":
            if (segundoNumero === 0) {
                visor.value = "Erro";
                operador = null;
                novoNumero= true;
                return;
            }
            resultado = primeiroNumero / segundoNumero;
            break;
    }
     visor.value = Number (resultado.toFixed(8));

     operador = null;
     novoNumero = true;
    }


    //função limpar
function limpar()
{
    visor.value ="0";
    primeiroNumero = null;
    operador = null;
    novoNumero = true;

}

// Eventos do teclado do computador
document.addEventListener("keydown", function(event) {

    // Verifica se foi digitado um número ou ponto
    if ((event.key >= "0" && event.key <= "9") || event.key === ".") {
        digitar(event.key);
    }

    // Verifica se foi digitado um operador
    else if (["+", "-", "*", "/"].includes(event.key)) {
        escolherOperador(event.key);
    }

    // Verifica se foi pressionado Enter ou =
    else if (event.key === "Enter" || event.key === "=") {
        calcular();
    }

    // Verifica se foi pressionado Backspace ou Escape
    else if (event.key === "Escape" || event.key === "Backspace") {
        limpar();
    }

});

// Eventos dos botões
for (let botao of botoesNumero) {
    botao.addEventListener('click', function() {
        digitar(botao.value);
    });
}

for (let botao of botoesOperador) {
    botao.addEventListener('click', function(){
        escolherOperador(botao.dataset.op, botao.value);
    });
}


botaoIgual.addEventListener('click', calcular);
botaoLimpar.addEventListener('click', limpar);
