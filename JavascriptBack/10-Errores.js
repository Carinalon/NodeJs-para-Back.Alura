//const edad; //const no esta inicializado SyntaxError
const edad = 39; 
console.log(edad);

console.log(edadPersona);  //ReferenceError: edadPersona is not defined  error de referencia

/*RangeError: cuando el código recibe datos del tipo correcto, pero
no dentro del formato aceptable. Por ejemplo, un procesamiento
que solo se puede hacer con números enteros mayores o iguales
a cero, pero recibe -1.*/

/*TypeError: Indica que el código esperaba recibir datos de cierto
tipo, como una cadena de texto, pero recibió otro tipo, como un
número, booleano o nulo*/ 


/*
stacktrace o pila de llamada, es todo el camino que siguio Node para llegar al error
at Object.<anonymous> (C:\Users\cholo\Documents\2-cursos\Alura Node JS\JavascriptBack\10-Errores.js:5:13)       
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at Function._load (node:internal/modules/cjs/loader:1282:12)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
    at node:internal/main/run_main_module:36:49
*/ 
