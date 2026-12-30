import { Boxes, Plus } from 'lucide-react'

export default function Header({ onAddTask }) {
  return (
    <header className="header">
      <div className="brand">
        <Boxes size={30} />
        <div>
          <h1>KubeTask</h1>
          <span>Task Management Platform</span>
        </div>
      </div>

      <button className="primary-button" onClick={onAddTask}>
        <Plus size={18} />
        New Task
      </button>
    </header>
  )
}