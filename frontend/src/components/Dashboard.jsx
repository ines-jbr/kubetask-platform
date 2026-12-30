import { Search } from 'lucide-react'
import Statistics from './Statistics'
import TaskList from './TaskList'

export default function Dashboard({
  tasks,
  activeFilter,
  search,
  onSearchChange,
  onEdit,
  onDelete,
}) {
  const filteredTasks = tasks.filter(task => {
    const matchesStatus =
      activeFilter === 'all' || task.status === activeFilter

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(search.toLowerCase())

    return matchesStatus && matchesSearch
  })

  return (
    <main className="dashboard">
      <h2>Task Overview</h2>
      <p className="subtitle">Organize, manage and track your tasks.</p>

      <Statistics tasks={tasks} />

      <div className="search-bar">
        <Search size={20} />
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={event => onSearchChange(event.target.value)}
        />
      </div>

      <TaskList
        tasks={filteredTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </main>
  )
}