import { fechaStr, calcStreak, contarUltimosNDias } from '../utils/dates'
import PropTypes from 'prop-types'

export default function HabitItem({ habit, onToggle, onDelete }) {
  const today = fechaStr()
  const doneToday = (habit.history || []).includes(today)
  const streak = calcStreak(habit.history)
  const last7 = contarUltimosNDias(habit.history, 7)
  const progress = Math.round((last7 / (habit.targetPerWeek || 1)) * 100)

  return (
    <div className="habit-item">
      <div className="left">
        <h4>{habit.title}</h4>
        <p>Objetivo semana: {habit.targetPerWeek} días | Completados: {last7}</p>
        <p>Progreso: {progress}% · Racha: {streak}d</p>
      </div>

      <div className="actions">
        <button className={doneToday ? 'btn btn-primary' : 'btn btn-outline-primary'} onClick={onToggle} disabled={doneToday} >
          {doneToday ? 'Finalizado' : 'Marcar hoy'}
        </button>
        {/* <button onClick={onClear}>Borrar historial</button> */}
        <button onClick={onDelete} className='btn btn-outline-danger'>Eliminar</button>
      </div>
    </div>
  )
}

HabitItem.propTypes = {
  habit: PropTypes.func.isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
}