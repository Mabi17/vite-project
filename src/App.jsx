import AddHabitForm from './components/AddHabitForm'
import HabitList from './components/HabitList'
import HabitsDashboard from './components/HabitsDashboard'
import { useLocalStorage } from './hooks/useLocalStorage'
import './index.css'

function App() {
  const [habits, setHabits] = useLocalStorage('habits', [
  ])

  function addHabit(habit) {
    setHabits(prev => [habit, ...prev])
  }

  function toggleComplete(id) {
    setHabits(prev => {
      const today = new Date().toISOString().slice(0, 10)
      return prev.map(h => {
        if (h.id !== id) return h
        const set = new Set(h.history || [])
        if (set.has(today)) {
          set.delete(today)
        } else {
          set.add(today)
        }
        return { ...h, history: Array.from(set).sort().reverse() }
      })
    })
  }

  function removeHabit(id) {
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  function clearHistory(id) {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, history: [] } : h))
  }

  return (
    <>
      <div className="container-title">
        <h1>Gestor de hábitos</h1>
      </div>
      <div className="container container-page">
        <AddHabitForm onAdd={addHabit} />
        <HabitsDashboard habits={habits} />
        <HabitList
          habits={habits}
          onToggle={toggleComplete}
          onDelete={removeHabit}
          onClearHistory={clearHistory}
        />
      </div>
    </>
  )
}

export default App
