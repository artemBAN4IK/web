import { Pool } from 'pg'

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'notes',
    password: 'example',
    port: 5432,
});

export async function getNotes() {
    const client = await pool.connect();
    try {
        const res = await client.query('SELECT * FROM notes');
        return res
    } finally {
        client.release();
    }
}

export async function createNote(note) {
    const client = await pool.connect();
    try {
        const { rows } = await client.query(
            'INSERT INTO notes VALUES (DEFAULT, $1, $2, $3) RETURNING *',
            [note.title, note.description, note.date]
        )
        return {
            status: true,
            data: rows[0]
        }
    } catch (e) {
        console.log(e)
        return {
            status: false,
            data: null
        }
    } finally {
        client.release();
    }
}

export async function deleteNote(id) {
    await pool.query('DELETE FROM notes WHERE id = $1', [id])
}
