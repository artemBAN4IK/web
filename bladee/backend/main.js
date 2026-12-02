import { createServer } from 'node:http';
import { getNotes } from './db.js';

const PORT = 3000
const HOST = '127.0.0.1'

const server = createServer(async (req, res) => {
    const result = await getNotes()
    console.log(result)
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World!\n');
});


server.listen(PORT, HOST, () => {
    console.log(`Listening on ${HOST}:${PORT}`);
});
