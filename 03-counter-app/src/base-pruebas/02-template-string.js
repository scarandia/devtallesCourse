//Funcion para hacer pruebas - Esta debe ser exportada para poder testeada

export function getSaludo(nombre) {
    return 'Hola ' + nombre;
}

const nombre = 'Sebastian'

console.log( `Este es un texto: ${ getSaludo( nombre ) }  ` );