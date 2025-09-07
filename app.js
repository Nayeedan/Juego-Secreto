let numeroSecreto = 0;
let intentos = 0;
let numerosSorteados= [];
let numeroMaximo= 10

function asignarTextoElemento(elemento,texto) { //parametros q reciben
    let elementoHTML=document.querySelector(elemento);//cuando hay algo especica que queremos buscar se coloca comillas , si es variable es sin comilas
    elementoHTML.innerHTML = texto;   //lo mismo variable es por ello es sin comillas
    return;
}
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${intentos==1 ? 'vez' : 'veces'}`) //esta llmando desed el html
        document.getElementById('reiniciar').removeAttribute('disabled');

        } else {
            //el usuario no acerto
        if(numeroDeUsuario > numeroSecreto) {
              asignarTextoElemento('p', "El numero es menor");
        } else {
            asignarTextoElemento('p', "El numero secreto es mayor");
    }
    intentos++; // esto hace q cada q pase se sume ps
    limpiarCaja();
}
    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value= '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(numerosSorteados);
    //Si ya sorteamos todos los numeros
    if(numerosSorteados.length== numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles')

    }else {

    // si el numero generado esta incluido en la lista 
    if(numerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();

    } else { 
        numerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
 }
}

function condicionesIniciales() {
    asignarTextoElemento('h1' , 'Juego del número secreto!'); //esto llama a la function asignarTextoElemento
    asignarTextoElemento('p' , `Escoge un número del 1 al ${numeroMaximo} `);
    numeroSecreto = generarNumeroSecreto();
    intentos=1
} 

function reiniciarJuego() {
    //limpiar caja y 
    limpiarCaja();
    //indicar mensaje de intervalo de numero osea eso del 1 al 10
    //genera el numero aleatorio nuevamente , y inicializar el numero de intentos y 
    condicionesIniciales();

    //dejar denuevo el boton desabilitado de nuevo juegos
    document.querySelector('#reiniciar').setAttribute('disabled','true')
}

condicionesIniciales();