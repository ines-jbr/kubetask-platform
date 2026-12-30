import { useState, useEffect } from 'react'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import TaskForm from './components/TaskForm'

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from './services/api'

import './App.css'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks()
        setTasks(data)
      } catch {
        setError('Unable to load tasks. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  function handleAddTask() {
    setError('')
    setEditingTask(null)
    setShowForm(true)
  }

  function handleEdit(task) {
    setError('')
    setEditingTask(task)
    setShowForm(true)
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this task?')) return

    try {
      setError('')

      await deleteTask(id)

      setTasks(previous =>
        previous.filter(task => task.id !== id)
      )
    } catch {
      setError('Unable to delete the task.')
    }
  }

  async function handleSave(data) {
    if (saving) return

    try {
      setSaving(true)
      setError('')

      if (editingTask) {
        const updatedTask = await updateTask(editingTask.id, data)

        setTasks(previous =>
          previous.map(task =>
            task.id === updatedTask.id ? updatedTask : task
          )
        )
      } else {
        const newTask = await createTask(data)

        setTasks(previous => [...previous, newTask])
      }

      setShowForm(false)
      setEditingTask(null)

    } catch {
      setError('Unable to save the task.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Header onAddTask={handleAddTask} />

      <div className="layout">
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <div className="main-content">
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          {loading ? (
            <div className="loading-message">
              Loading tasks...
            </div>
          ) : (
            <Dashboard
              tasks={tasks}
              activeFilter={activeFilter}
              search={search}
              onSearchChange={setSearch}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
          saving={saving}
          error={error}
        />
      )}
    </>
  )
}