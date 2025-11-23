// conversion implicita

const edad = 39;
const edadUsuario = "39a"; //Nan

console.log(edad === edadUsuario); //triple igual compara valor y tipo//

console.log(edad + edadUsuario); //al tener + JS  concatena//

console.log(edad - edadUsuario); //al tener - JS  convierte a numero//

//Conversion explicita

console.log(edad + Number(edadUsuario)); //convierte a numero//
console.log(String(edad + edadUsuario));

console.log(edad.toString() + edadUsuario);
