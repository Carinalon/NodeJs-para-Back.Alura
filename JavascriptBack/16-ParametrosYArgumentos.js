

function sumar (a, b){ // a y b son parametros
 let c =  a + b;
 c *= 10/100;

 function multiplicaNumero(a,b){
    return a*b;
 }
 return c + multiplicaNumero(a,b);
}

function saludar(){
    console.log('Hola!');
}

function mostrarTexto(texto, texto2, texto3){
    console.log(texto);
    console.log(texto2); // undefined porque no le pase ningun argumento
    console.log(texto3);
}

saludar();
mostrarTexto('Esto es un texto dinamico', 'este es el texto 2', 'este es el texto 3'); //este texto se pasa como argumento cuando llamo a la funcion.

function mostrarTexto2(texto = 'Texto por defecto'){ // texto tiene un valor por defecto puedo cargar un valor  por si acaso no se le pone argumento
    console.log(texto);
}

mostrarTexto2();