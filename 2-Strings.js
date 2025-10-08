var nombreCompleto = "Juan Perez";
var ciudadDomicilio = "BsAS";
var fechaNacimiento = "10/10/2025";
var independencia = "9 de Julio de 1816";

var fichaTecnicaModo1 = 'Nombre del producto\n\
Código del producto\n\
Valor;'

var fichaTecnicaModo2 = ' modo 2: Nombre del producto\n'+ //de esta maner estamos concatenando strings
'Código del producto\n'+
'Valor';

//template strings
var fichaTecnicaModo3 = `modo 3: 
Nombre del producto
Código del producto
Valor;`

console.log(nombreCompleto.toLowerCase());
console.log(ciudadDomicilio.toUpperCase());
console.log(fechaNacimiento.length); //length nos devuelve la cantidad e caracteres que tiene el dato.es un metodo


//console.log(fichaTecnicaModo3);