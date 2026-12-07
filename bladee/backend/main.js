import { createServer } from 'node:http';
import { getNotes, createNote, deleteNote } from './db.js';

const PORT = 3000
const HOST = '127.0.0.1'

const server = createServer(async (req, res) => {
    // 1. Set CORS headers on all responses
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // 2. Immediately respond to browser preflight (OPTIONS) checks
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    try {
        if (req.method === 'GET' && req.url === '/notes') {
            const { rows } = await getNotes()
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(rows))
            return;
        }

        if (req.method === 'POST' && req.url === '/notes') {
            const buffers = [];

            // Собираем все фрагменты (Buffer) из потока
            for await (const chunk of req) {
                buffers.push(chunk);
            }

            // Объединяем буферы в единую строку
            const rawBody = Buffer.concat(buffers).toString();
            const parsedData = JSON.parse(rawBody);
            const result = await createNote(parsedData)
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result))
            return;
        }

        if (req.method === 'DELETE') {
            const origin = req.headers.origin;
            if (origin && !/^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(origin)) {
                res.writeHead(403);
                res.end();
                return;
            }

            const noteMatch = req.url.match(/^\/notes\/([1-9]\d*)$/);
            if (!noteMatch) {
                res.writeHead(404);
                res.end();
                return;
            }

            await deleteNote(noteMatch[1])
            res.writeHead(204);
            res.end();
            return;
        }
    } catch (e) {
        console.log(e)
        res.writeHead(e instanceof SyntaxError ? 400 : 500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: false, data: null }))
        return;
    }

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World!\n');
});


server.listen(PORT, HOST, () => {
    console.log(`Listening on ${HOST}:${PORT}`);
});
