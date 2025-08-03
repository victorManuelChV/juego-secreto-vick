
let numeroSecreto = 0; // no los quitamos porque deben de estar declarados al inicio y de forma global para mejor alcance
// podemos colocarles 0 en lugar de mandar a llamar la funcion generarNumeroSecreto()
//console.log(numeroSecreto);
let intentos = 0; // lo definimos en 0 porque ya en la funcion condicionesIniciales() va a definir su valor inicial
let lista = []; //definimos nuestra lista
let numeroMaximo = 10;
let juegosPermitidos = 4;
let contador = 1;

//Acceder a los elemento de index.html con DOM  (DOCUMENT OBJECT MODEL)
//let titulo = document.querySelector("h1"); //QuerySelector permite acceder a cada elemento, como parametros espera al selecctor al cual vamos a acceder, en este caso ser h1
//h1 es el titulo en mi pagina web, la variable titulo no guarda un texto si no que guarda un objeto, el cual se le puede aseignar un texto, tamaño,etc
//al titulo lo identificamos en html como <h1></h1>
//document es un objeto global que rrepresenta la pagina web global, que a traves de el puedes acceder a todos los elmentos HTML de la pagina y 
//manipularlos

//titulo.innerHTML = "Juego del numero secreto"; //TITULO ES UNA VARIABLE DE TIPO html heading element, este titulo se vera en la pagina html


//let parrafo = document.querySelector("p") //seleccionamos ahora al elemento p que esta en mi index.html, el cual permite añadir un mensaje
//parrafo.innerHTML = "Coloca un número del 1 al 10" //ahora vamos a colocar un mensaje

//trabajaremos con los botones del index.html y poder interactuar con los botones
//aqui el objetivo sera que al momento de dar clic haga o ejecute todo la logica del juego

//primero vamos a empezar interactuando con los boton en html lo identificamos con button
//Automitizar codigo, para no reprtir codigo
//function asignarTextoElemento(){
//    let titulo = document.querySelector("h1");
//    titulo.innerHTML = "Juego del numero secreto";
//}

function verificarIntento(){   //esta funcion lo llamamos desde el html
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //vamos a mandar a llamar el input a traves de su "id" con getElementBYId
    //varificamos que a pesar de que el input en el html esta definido con type="number" nos da un string, entonces utilizaremos paseInt
    //console.log(numeroSecreto);
    //console.log(numeroDeUsuario);
    //console.log(typeof(numeroDeUsuario));
    //console.log(typeof(numeroSecreto));
    //console.log(numeroDeUsuario === numeroSecreto); //vamos a comparar los valores y nos retornara un valor booleano
    //alert("Click desde el botón"); //con el triple "===" igual estamos validando que sean iguales en valor y en tipo de dato
    
    //console.log(intentos)
    if (numeroDeUsuario == numeroSecreto){
        //mandamos a llamar funcion
        asignarTextoElemento("p",`Acertaste el número en ${intentos} ${(intentos ===1) ? "intento":"intentos"}`); //aplicamos templete ternario para expresar la palabra intento en
        //plural o singular
        //una vez que adinvine el numero haremos que se active el botton "jugar de nuevo", para eso vamos a remover el disabled del botton
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else{
        //El usuario no acerto el numero
        if (numeroDeUsuario>numeroSecreto){
            asignarTextoElemento("p","El numero secreto es menor");
            }else{
                asignarTextoElemento("p","El numero secreto es mayor");
                }
                intentos++;
                limpiarCaja();
    }
        
    return;

}

//vamos a hacer una funcion que limpie el numero que ingresa el usario
function limpiarCaja(){
    //let valorCaja = podemos hacer la funcion sin definir la variable valorCaja
    document.querySelector("#valorUsuario").value = ""; //esta forma es similar al usar getElementById, solo que con querySelector y para mandar a llamar al
    //id del input debemos colocar el signo del numeral o gato
    //valorCaja.value = "";
}

//funcion para activar el botton de "Jugar de nuevo"
function reiniciarJuego(){
    
    if (contador<=juegosPermitidos){
        //limpiamos caja
        limpiarCaja();
        //indicar mensaje de inicio "Coloca un número del 1 al 10"
        //generar el numero aleatorio 
        //reiniciar o volver a inicializar el numero de intentos
        condicionesIniciales();
        //deshabilitar el botton de "Jugar de nuevo"
        document.querySelector("#reiniciar").setAttribute("disabled", true) //para volver a colocar la deshabilitacion del boton debos colocar
        // dos argumentos (nombre, valor) a diferencia de removeAttribute, 
        //habilitar el botton de "Intentar"
        
    }else{
        asignarTextoElemento("p",`Haz alcanzado el limite de ${juegosPermitidos} ${juegosPermitidos===1 ? "juego":"juegos"} ${juegosPermitidos===1 ? "permitido":"permitidos"} `)
    }
    
}


//llamamos a la funcion
//puedes hacer el llamdo de una funcion en JS como en html pero solo en eventos
//asignarTextoElemento();

//nota:JS es un lengauje que lee de forma secuecial el codigo al momento de ejecutarse, osea, ejecuta de arriba hacia abajo
//En el caso de ejecutar funciones, primero lee todas las funciones por si son llamadas en algun momento del codigo, es por ello que no
//importa en que momento del codigo se definan estas funciones a esto se le comone como "HOISTING" (HACE EL MOVIMIENTO DE LAS
// VARIABLES DE LAS FUNCIONES AL INICIO DEL CODIGO )  

//VAMOS A HACER QUE NUESTRA  FUNCION asignarTextoElemento pase a ser generica, que consiste en definirle parametros

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//elemento = eteiqueta que se va a cambiar
//texto = mensaje a mostrar


//Creamos una funcion para mensajes iniciales

function condicionesIniciales(){
    asignarTextoElemento("h1","Juego del numero secreto"); 
    //con lo anterior ya podemos hacer para la parte del parrafo
    asignarTextoElemento("p",`Coloca un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(); //sin let porque no estamos declarando nuevamente el numero secreto
    intentos = 1;
    contador++;
    
}

condicionesIniciales();

 function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    //Ponemos un console.log para ver como se va incrementando las lista
    console.log(lista);
    console.log(numeroGenerado);
    //ya sorteamos todos los numeros?
    if (lista.length == numeroMaximo){
        asignarTextoElemento("p","Ya se asignaron todos los numeros posibles")
    }else {//si el numero generado esta incluido en la lista hacemos una operacion si no obtenemos otro numero
        if (lista.includes(numeroGenerado)){

            return generarNumeroSecreto();

            }else{
                lista.push(numeroGenerado);
                return numeroGenerado;
                }
        }
 }
//Nota: la RECURSIVIDAD EN UNA FUNCION ES QUE SE LLAME A SI MISMA

 //Nota una variable definida dentro de una fucion tiene un alcance a nivel local o bloque
 //mientra que una variable definida fuera de una funcion o bloque tiene un alcance a nivel global
 



