import { Pencil, Trash2 } from 'lucide-react'

const statusLabels = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
}

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`badge ${task.priority}`}>
          {task.priority} priority
        </span>

        <span className={`badge ${task.status}`}>
          {statusLabels[task.status]}
        </span>
      </div>

      <h3>{task.title}</h3>
      <p>{task.description || 'No description'}</p>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}>
          <Pencil size={16} />
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </article>
  )
}