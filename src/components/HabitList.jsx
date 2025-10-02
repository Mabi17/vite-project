import HabitItem from './HabitItem'
import PropTypes from 'prop-types'

export default function HabitList({ habits, onToggle, onDelete, onClearHistory }) {
  if (!habits.length) return <p>No hay hábitos. Agrega uno arriba.</p>
  return (
    <div className="habit-list">
      {habits.map(h => (
        <HabitItem
          key={h.id}
          habit={h}
          onToggle={() => onToggle(h.id)}
          onDelete={() => onDelete(h.id)}
          onClear={() => onClearHistory(h.id)}
        />
      ))}
    </div>
  )
}

HabitList.propTypes = {
  habits: PropTypes.func.isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onClearHistory: PropTypes.func.isRequired,
}
