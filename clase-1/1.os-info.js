const os = require('node:os');

console.log('Información del Sistema Operativo:');
console.log('----------------------------------');

console.log('Nombre del sistema operativo: ', os.platform());
console.log('Versión del sistema operativo: ', os.release());
console.log('Arquitectura: ', os.arch());
console.log('CPUs: ', os.cpus()); // <- podremos escalar procesos en Node
console.log('Memoria disponible: ', os.freemem() / 1024 / 1024);
console.log('Memoria total: ', os.totalmem() / 1024 / 1024);
console.log('Uptime hrs:', os.uptime() / 60 / 60);
