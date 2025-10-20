const http = require('node:http');
const fs = require('node:fs');
const { error } = require('node:console');

const desiredPort = process.env.PORT ?? 3000;

const processRequest = (req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (req.url == '/') {
        res.end('<h1>Bienvenido a la página de inicio</h1>');
    } else if (req.url == '/img.png') {
        fs.readFile('./clase-2/logo_crumar.png', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end(`<h1>500 Internal Error Server     ${err}</h1>`);
            } else {
                res.setHeader('Content-Type', 'image/png');
                res.end(data);
            }
        });

    } else if (req.url == '/contacto') {
        res.end('<h1>NO hay contacto</h1>');
    } else {
        res.statusCode = 404;
        res.end('<h1>404</h1>');
    }
}

const server = http.createServer(processRequest);

server.listen(desiredPort, () => {
    console.log(`Server listening on port http://localhost:${desiredPort}`);
});