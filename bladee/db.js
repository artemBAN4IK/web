const SRV = 'http://127.0.0.1:3000'

export async function getNotes() {
    const result = await fetch(`${SRV}/notes`, {
        method: 'GET'
    })
    if (!result.ok) {
        throw new Error(`HTTP error! status: ${result.status}`);
    }
    const data = await result.json();
    return data
}

export async function createNote(note) {
    const result = await fetch(`${SRV}/notes`, {
        method: 'POST',
        body: JSON.stringify(note)
    })
    const data = await result.json();
    return data
}

export async function deleteNote(id) {
    const result = await fetch(`${SRV}/notes/${id}`, {
        method: 'DELETE'
    })
    if (!result.ok) {
        throw new Error(`HTTP error! status: ${result.status}`);
    }
}
