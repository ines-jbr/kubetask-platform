import {
  Layers,
  Clock,
  LoaderCircle,
  CheckCircle,
} from 'lucide-react'

export default function Statistics({ tasks }) {
  const stats = [
    {
      label: 'Total Tasks',
      value: tasks.length,
      icon: Layers,
      color: 'blue',
    },
    {
      label: 'Pending',
      value: tasks.filter(t => t.status === 'pending').length,
      icon: Clock,
      color: 'orange',
    },
    {
      label: 'In Progress',
      value: tasks.filter(t => t.status === 'in_progress').length,
      icon: LoaderCircle,
      color: 'purple',
    },
    {
      label: 'Completed',
      value: tasks.filter(t => t.status === 'completed').length,
      icon: CheckCircle,
      color: 'green',
    },
  ]

  return (
    <div className="statistics">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div className="stat-card" key={label}>
          <div className={`stat-icon ${color}`}>
            <Icon size={24} />
          </div>
          <div>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
        </div>
      ))}
    </div>
  )
}