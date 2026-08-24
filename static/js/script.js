

document.getElementById('titulo').innerHTML = "Hello JavaScript";
document.getElementById('variaveis').innerHTML = "Variaveis";

function myFuncao() {
    document.getElementById('titulo').innerHTML = "Hello Flamingo"
    document.getElementById('titulo').style.color = "Pink"
    document.getElementById('titulo').style.background = "Grey"
}

function myFuncaoVoltar() {
    document.getElementById('titulo').innerHTML = "Hello JavaScript"
    document.getElementById('titulo').style.color = "Black"
    document.getElementById('titulo').style.background = "transparent"
}

// window.write() > escreve um conteudo dentro dos parenteses e apaga o resto do html
let sequencia = 0;
function myAlert() {
    if (sequencia === 0) {
        window.alert('VC É GAY');
        sequencia = 1
    }
    else {
        window.alert('🤨🫵🏳️‍🌈');
        sequencia = 0
    }

}

// Tipos de Variaveis:

// String
let texto = "Texto em Aspas Duplas";
let texto_2 = 'Texto em Aspas Simples';

// Numbers
let num1 = 10;
let num2 = 0.5;

// Formatos
let v_let = 'Pode ser mudado';

const v_cosnt = "Não pode ser Mudado";

const h3_texto1 = document.getElementById('v_texto')
const h3_num1 = document.getElementById('v_num')
const h3_tipos = document.getElementById('v_tipos')

function mudarVar() {
    v_let = "Valor Alterado";
    h3_tipos.innerHTML = 'Variavel let: ' + v_let + '<br>' + "Variavel cosnt: " + v_cosnt
}

function voltarVar() {
    v_let = "Pode ser mudado";
    h3_tipos.innerHTML = 'Variavel let: ' + v_let + '<br>' + "Variavel cosnt: " + v_cosnt
}

h3_texto1.innerHTML = 'Texto com: " ' + texto + '"<br>' + "Texto com ': " + texto_2 + '\''
h3_num1.innerHTML = 'Numero Inteiro: ' + num1 + '<br>' + "Numero Flutuante: " + num2
h3_tipos.innerHTML = 'Variavel let: ' + v_let + '<br>' + "Variavel cosnt: " + v_cosnt






