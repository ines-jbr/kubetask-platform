import { useState } from 'react'
import { X } from 'lucide-react'

export default function TaskForm({ task, onSave, onClose, saving, error }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'pending',
    priority: task?.priority || 'medium',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (saving || !form.title.trim()) return

    onSave({
      ...form,
      title: form.title.trim(),
    })
  }

  return (
    <div className="modal-overlay">
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>{task ? 'Edit Task' : 'Create Task'}</h2>

          <button type="button" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <label>Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={200}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
        />

        <label>Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <label>Priority</label>
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
        )}

        <div className="form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Task'}
          </button>
        </div>
      </form>
    </div>
  )
}