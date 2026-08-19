
let sequencia = 0;
document.getElementById('titulo').innerHTML = "Hello JavaScript";
document.getElementById('variaveis').innerHTML = "Variaveis";

function myFuncao() {
    document.getElementById('titulo').innerHTML = "Hello Flamingo"
}

function myFuncaoVoltar() {
    document.getElementById('titulo').innerHTML = "Hello JavaScript"
}

// window.write() > escreve um conteudo dentro dos parenteses e apaga o resto do html

function myAlert() {
    if (sequencia === 0) {
        window.alert('Quem Clicou é Viado');
        sequencia = 1
    }
    else {
        window.alert('IIIIIIIIIHHH VIADÃO');
        sequencia = 0
    }

}

