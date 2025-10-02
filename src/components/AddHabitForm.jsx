import { useState } from 'react'
import PropTypes from 'prop-types'

export default function AddHabitForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [targetPerWeek, setTargetPerWeek] = useState(0)
  const [timePerWeek, setTimePerWeek] = useState(0)

  function submit(e) {
    e.preventDefault()
    if (!title.trim()) return
    const newHabit = {
      id: Date.now(),
      title: title.trim(),
      timePerWeek: Number(timePerWeek) || 0,
      targetPerWeek: Number(targetPerWeek) || 3,
      history: []
    }
    onAdd(newHabit)
    setTitle('')
    setTargetPerWeek(0)
    setTimePerWeek(0)
  }

  return (
    <form className="p-3 border rounded form-habits" onSubmit={submit}>
      <div className="mb-3">
        <label className="form-label">Nombre del hábito</label>
        <input
          type="text"
          className="form-control"
          placeholder="Ej. Caminar 30 min"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div className='row'>
        <div className='col-6'>
          <div className="">
            <label className="form-label">Minutos al día</label>
            <input
              type="number"
              className="form-control"
              min="1"
              value={timePerWeek}
              onChange={e => setTimePerWeek(e.target.value)}
            />
          </div>
        </div>

        <div className='col-6'>
          <div className="mb-3">
            <label className="form-label">Días objetivo por semana</label>
            <input
              type="number"
              className="form-control"
              min="1"
              max="7"
              value={targetPerWeek}
              onChange={e => setTargetPerWeek(e.target.value)}
            />
          </div>
        </div>
      </div>


      <button type="submit" className="btn btn-primary w-100">
        Agregar
      </button>
    </form>
  )
}

AddHabitForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
}
