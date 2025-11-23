function sumar (a, b){
 let c =  a + b;
 c *= 10/100;

 function multiplicaNumero(a,b){
    return a*b;
 }
 return c + multiplicaNumero(a,b);
}




const numero1 =sumar(5, 10);
const numero2 = sumar(20,30);

console.log(sumar(5, 10));
console.log(sumar(20,30));


