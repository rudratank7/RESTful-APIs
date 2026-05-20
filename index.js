require("dotenv").config();
const http = require('http');
const app = require('./app');

const { port } = require('./config/keys');
const serverPort = port || 3000;

// CREATE SERVER
const server = http.createServer(app);

// LISTEN SERVER
server.listen(serverPort, () => {
    console.log(`Server is running on port ${serverPort}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${serverPort} is already in use. Change PORT in .env or stop the process using that port.`);
        process.exit(1);
    }
    console.error('Server error:', err);
    process.exit(1);
});