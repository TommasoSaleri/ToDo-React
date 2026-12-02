import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const CHIAVE = "todo-tasks"

function caricaStato() {
  const testo = localStorage.getItem(CHIAVE)
  if (testo === null) return []
  return JSON.parse(testo)
}

function salvaStato(tasks) {
  localStorage.setItem(CHIAVE, JSON.stringify(tasks))
}

function App() {
  const [tasks, setTasks] = useState(caricaStato)   // la ricetta, senza parentesi

  function aggiorna(nuoviTasks) {
    setTasks(nuoviTasks)
    salvaStato(nuoviTasks)        // salvo i task NUOVI, non tasks
  }

  function aggiungiTask(title) {
    aggiorna([...tasks, { id: Date.now(), title: title, completed: false }])
  }

  function modificaTask(id, nuovoTitolo) {
    aggiorna(tasks.map(t =>
      t.id === id ? { ...t, title: nuovoTitolo } : t    // stessa formula di toggleTask
    ))
  }

  function toggleTask(id) {
    aggiorna(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  function eliminaTask(id) {
    aggiorna(tasks.filter(t => t.id !== id))
  }

  const completati = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>I miei task</h1>
      <TodoInput onAggiungi={aggiungiTask} />
      <TodoList tasks={tasks} onToggle={toggleTask} onElimina={eliminaTask} onModifica={modificaTask} />
      <p id="info">Totali: {tasks.length} · Completati: {completati}</p>
    </main>
  )
}

export default App