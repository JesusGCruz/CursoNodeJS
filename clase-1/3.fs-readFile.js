const fs = require('node:fs');

console.log('Leyendo el primer archivo ...');
fs.readFile('./archivo.txt', 'utf-8', (err, data) => { // ejecutas este callback
    console.log('Primer texto: \n', data);
});

console.log('--> Hacer cosas mientras se lee el archivo ...');

console.log('Leyendo el segundo archivo ...');
fs.readFile('./archivo2.txt', 'utf-8', (err, data) => { // ejecutas este callback
    console.log('Segundo texto: \n', data);
});


