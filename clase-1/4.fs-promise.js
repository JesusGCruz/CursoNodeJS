//  Esto sólo en los módulos nativos
// que no tienen promesas nativas

//const { promisify } = require('node:util');
//const readFilePromise = promisify(fs.readFile);

const fs = require('node:fs/promises');
console.log('Leyendo el primer archivo ...');
fs.readFile('./archivo.txt', 'utf-8')
    .then(data => {
        console.log('Primer texto: \n', data);
    });

console.log('--> Hacer cosas mientras se lee el archivo ...');

console.log('Leyendo el segundo archivo ...');
fs.readFile('./archivo2.txt', 'utf-8')
    .then(data => {
        console.log('Segundo texto: \n', data);
    });


