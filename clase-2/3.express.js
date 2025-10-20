const express = require('express');
const panqueNuez = require('./store/panqueNuez.json');

const PORT = process.env.PORT ?? 3000;

const app = express();
// Ocultar que se está utilizando la tecnologia de Express
app.disable('x-powered-by');

//Midderware (procesa todas las peticiones antes de llegar a sus metodos)
app.use(express.json()); // Hace exactamente lo mismo que el midderware de abajo
console.log("git de");
for (let i = 0; i <= 100; i++) {
    console.log(i);
}

// app.use((req, res, next) => {
//     //tracker la request a la base de datos
//     //revisar si el usuario tiene cookies
//     //next(); //si no se pone el next no deja continuar su camino a la petición

//     if(req.method != 'POST') return next();
//     if(req.headers['content-type'] != 'application/json') return next();

//     // solo llegan los request que son post y que tienen el content-type application/json

//     let body = '';

//     req.on('data', chunk => {
//         body += chunk.toString();
//     });

//     req.on('end', () => {
//         const data = JSON.parse(body);
//         data.timestamp = Date.now();
//         // mutar la request y meter la información el req.body
//         req.body = data;
//         next();
//     });
// });

app.get('/store/panque-nuez', (req, res) => {
    res.json(panqueNuez);
});

app.post('/store', (req, res) => {
    // se guarda el req.body en db
    res.status(201).json(req.body);
});

//La ultima a la que llega, tratamos todas las rutas y metodos no encontrados
app.use((req, res) => {
    res.status(404).send('<h1>404</h1>');
});

app.listen(PORT, () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
});