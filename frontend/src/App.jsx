import { useState } from 'react'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TaskForm from './components/TaskForm'

import './App.css'

const initialTasks = [
  {
    id: 1,
    title: 'Learn Docker',
    description: 'Build and manage Docker containers.',
    status: 'completed',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Learn Kubernetes',
    description: 'Deploy applications using Kubernetes.',
    status: 'in_progress',
    priority: 'high',
  },
  {
    id: 3,
    title: 'Learn Helm',
    description: 'Package Kubernetes applications.',
    status: 'pending',
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Configure Prometheus',
    description: 'Monitor application metrics.',
    status: 'pending',
    priority: 'low',
  },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  function handleAddTask() {
    setEditingTask(null)
    setShowForm(true)
  }

  function handleEdit(task) {
    setEditingTask(task)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (window.confirm('Delete this task?')) {
      setTasks(previous =>
        previous.filter(task => task.id !== id)
      )
    }
  }

  function handleSave(data) {
    if (editingTask) {
      setTasks(previous =>
        previous.map(task =>
          task.id === editingTask.id
            ? { ...task, ...data }
            : task
        )
      )
    } else {
      setTasks(previous => [
        ...previous,
        { ...data, id: Date.now() },
      ])
    }

    setShowForm(false)
    setEditingTask(null)
  }

  return (
    <>
      <Header onAddTask={handleAddTask} />

      <div className="layout">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <Dashboard
          tasks={tasks}
          activeFilter={activeFilter}
          search={search}
          onSearchChange={setSearch}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  )
}