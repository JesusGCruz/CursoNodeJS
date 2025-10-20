const http = require('node:http');
const { findAviablePort } = require('./10.free-port.js');

const desiredPort = process.env.PORT ?? 3000;

const server = http.createServer((req, res) => {
    console.log('request received');
    res.end('Hello World!');
});

findAviablePort(desiredPort).then(port => {
    server.listen(port, () => {
        console.log(`Server listening on port http://localhost:${port}`);
    });
});
