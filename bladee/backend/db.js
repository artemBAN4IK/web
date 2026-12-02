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
    const res = await client.query('SELECT * FROM notes');
    console.log(res)
}
