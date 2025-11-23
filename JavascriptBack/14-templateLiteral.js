const nombre = 'Juan';
const  paisNacim = ' Argentina';
const domicilio = 'Caba'


const texto ='Mi nombre es ' +nombre+', naci en ' +paisNacim+'.\n'+ 'Actualmente vivo en '+domicilio+ '.\n'

console.log(texto);

//template string

const textoTemplate = `Mi nombre es ${nombre}, naci en ${paisNacim}.Actualmente vivo en ${domicilio}.`

console.log(texto);
console.log('**************');
console.log(textoTemplate);