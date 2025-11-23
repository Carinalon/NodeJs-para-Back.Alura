

const multiplicaNumeros = function(a, b, c){ //esta es una expresion de funcion
    const resultado = a*b*c;
    return resultado;
}

//arrow function

const multiplicaNumerosFlecha = (a,b,c) => a*b*c;

const potenciaDe2 = numero => numero * numero;



console.log(multiplicaNumeros(1,2,3));
console.log(potenciaDe2(5));