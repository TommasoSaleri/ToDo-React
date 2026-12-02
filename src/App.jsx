import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  const [tasks, setTasks] = useState([])

  function aggiungiTask(title) {
    setTasks([...tasks, { id: Date.now(), title: title, completed: false }])  // spread
  }

  function toggleTask(id) {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t                    // map
    ))
  }

  function eliminaTask(id) {
    setTasks(tasks.filter(t => t.id !== id))                                 // filter
  }

  const completati = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>I miei task</h1>
      <TodoInput onAggiungi={aggiungiTask} />
      <TodoList tasks={tasks} onToggle={toggleTask} onElimina={eliminaTask} />
      <p id="info">Totali: {tasks.length} · Completati: {completati}</p>
    </main>
  )
}

export default App