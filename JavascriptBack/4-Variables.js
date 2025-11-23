/*var base = 10;
var altura = 20;
var figura = "rectangulo";
var area = base * altura; /*var es de ambito global

{
    {
        console.log(area);
    }
}
console.log(area);
*/

{
  let base = 10;
  let altura = 20;
  let figura = "rectangulo"; /*let es bloque*/
  let area = base * altura;
  {
    console.log(area);
  }
}

{
  {
    const base = 10;
    const altura = 20;
    const figura = "rectangulo"; /*const tambien  es de bloque, pero su valor no puede cambiar*/
    const area = base * altura;
    console.log(area);
  }
}console.log(area);
