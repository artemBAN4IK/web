import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { getNotes, createNote, deleteNote } from './db.js'

const NOTES_KEY = 'notes'
const notes = await initDB()
let currentNote = notes[0]
let deletingNote = false

const editor = new Editor({
    element: document.querySelector('#editor-content'),
    extensions: [StarterKit],
    content: '',
    onUpdate: () => {
        if (currentNote) {
            currentNote.description = editor.getJSON()
            localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
        }
    }
})

const iconHide = document.getElementById('hide')
const app = document.getElementById('app')
const createBtn = document.getElementById('create-btn')
const modal = document.getElementById('shadow')
const btnSave = document.getElementById('btn-save')
const btnClose = document.getElementById('btn-close')
const btnDelete = document.getElementById('btn-delete')

iconHide.addEventListener('click', () => {
    app.classList.toggle('app_navbar-hidden')
})

const toolButtons = document.querySelectorAll('[data-tiptap-button]')

const commands = {
    bold: () => editor.chain().focus().toggleBold().run(),
    italic: () => editor.chain().focus().toggleItalic().run(),
    strike: () => editor.chain().focus().toggleStrike().run(),
    code: () => editor.chain().focus().toggleCode().run(),
    h1: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
    h2: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    bulletList: () => editor.chain().focus().toggleBulletList().run(),
    orderedList: () => editor.chain().focus().toggleOrderedList().run(),
    blockquote: () => editor.chain().focus().toggleBlockquote().run(),
    codeBlock: () => editor.chain().focus().toggleCodeBlock().run()
}

const activeNames = {
    h1: ['heading', { level: 1 }],
    h2: ['heading', { level: 2 }]
}

for (let button of toolButtons) {
    button.addEventListener('click', () => {
        commands[button.dataset.tiptapButton]()
    })
}

function updateToolButtons() {
    for (let button of toolButtons) {
        const name = button.dataset.tiptapButton
        const [type, attrs] = activeNames[name] || [name]
        button.classList.toggle('editor__tools_active', editor.isActive(type, attrs))
    }
}

editor.on('transaction', updateToolButtons)

createBtn.addEventListener('click', () => {
    modal.classList.add('shadow_active')
})

btnClose.addEventListener('click', () => {
    modal.classList.remove('shadow_active')
})

btnSave.addEventListener('click', async (e) => {
    e.preventDefault()
    const formTitle = document.getElementById('note-title')
    const formDescription = document.getElementById('note-description')
    const now = new Date()
    const note = {
        title: formTitle.value || 'Новая заметка',
        description: {
            content: [{
                type: 'paragraph',
                content: formDescription.value ? [{
                    text: formDescription.value,
                    type: 'text'
                }] : []
            }],
            type: 'doc'
        },
        date: now.toLocaleDateString('sv-SE'),
        created_time: now.toTimeString().slice(0, 8)
    }
    try {
        const res = await createNote(note)
        if (res.status === false) {
            console.log('Что то не так при сохранении')
            return
        }
        notes.unshift(res.data)
        currentNote = res.data
    } catch (e) {
        console.log(e)
        return
    }
    formTitle.value = ''
    formDescription.value = ''
    modal.classList.remove('shadow_active')
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
    renderNavbar()
})

btnDelete.addEventListener('click', async () => {
    const note = currentNote
    if (!note || deletingNote || !window.confirm('Удалить эту заметку?')) {
        return
    }

    deletingNote = true
    btnDelete.disabled = true
    try {
        await deleteNote(note.id)
    } catch (e) {
        console.log(e)
        window.alert('Не удалось удалить заметку')
        return
    } finally {
        deletingNote = false
        btnDelete.disabled = !currentNote
    }

    const index = notes.indexOf(note)
    notes.splice(index, 1)
    if (currentNote === note) {
        currentNote = notes[index] ?? notes[index - 1]
    }
    renderNavbar()
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
})

const days = [
    'Вс',
    'Пн',
    'Вт',
    'Ср',
    'Чт',
    'Пт',
    'Сб'
]

async function initDB() {
    try {
        return await getNotes()
    } catch (e) {
        console.log(e)
        return []
    }
}

function getNoteHTML(note) {
    const rootElement = document.createElement('div')
    rootElement.classList.add('navbar__month-note')

    const dateObj = new Date(note.date.length === 10 ? `${note.date}T00:00:00` : note.date)

    const dateElement = document.createElement('div')
    dateElement.classList.add('navbar__month-note-date')

    const num = document.createElement('div')
    num.classList.add('navbar__month-note-num')
    num.innerHTML = dateObj.getDate()

    const day = document.createElement('div')
    day.classList.add('navbar__month-note-day')
    day.textContent = days[dateObj.getDay()]
    if (note.created_time) {
        day.textContent += ' ' + note.created_time.slice(0, 5)
    }

    const fullDate = document.createElement('div')
    fullDate.classList.add('navbar__month-note-day')
    fullDate.textContent = dateObj.toLocaleDateString('ru-RU')

    dateElement.appendChild(num)
    dateElement.appendChild(day)
    dateElement.appendChild(fullDate)

    const descElement = document.createElement('div')
    descElement.classList.add('navbar__month-note-description')

    const title = document.createElement('b')
    title.textContent = `${note.title}...`

    const description = document.createElement('div')
    const text = note.description?.content?.[0]?.content?.map(({ text }) => text).join('')
    description.textContent = text ? `${text.slice(0, 50)}...` : ''

    descElement.appendChild(title)
    descElement.appendChild(description)

    rootElement.appendChild(dateElement)
    rootElement.appendChild(descElement)

    return rootElement
}

const navbarElement = document.getElementById('navbar')

function renderEditor() {
    btnDelete.disabled = !currentNote || deletingNote
    const description = currentNote?.description
    editor.commands.setContent(description?.type === 'doc' ? description : '', { emitUpdate: false })
}

function renderNavbar() {
    navbarElement.innerHTML = ''
    for (let note of notes) {
        const noteHTML = getNoteHTML(note)
        if (note === currentNote) {
            noteHTML.classList.add('navbar__month-note_active')
        }
        noteHTML.addEventListener('click', () => {
            currentNote = note
            renderNavbar()
            console.log(currentNote);
        })
        navbarElement.appendChild(noteHTML)
    }
    renderEditor()
}

renderNavbar()
