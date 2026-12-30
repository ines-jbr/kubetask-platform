import {
  LayoutDashboard,
  Clock,
  LoaderCircle,
  CheckCircle,
} from 'lucide-react'

const filters = [
  { value: 'all', label: 'All Tasks', icon: LayoutDashboard },
  { value: 'pending', label: 'Pending', icon: Clock },
  { value: 'in_progress', label: 'In Progress', icon: LoaderCircle },
  { value: 'completed', label: 'Completed', icon: CheckCircle },
]

export default function Sidebar({ activeFilter, onFilterChange }) {
  return (
    <aside className="sidebar">
      <h3>WORKSPACE</h3>

      {filters.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          className={`nav-item ${activeFilter === value ? 'active' : ''}`}
          onClick={() => onFilterChange(value)}
        >
          <Icon size={19} />
          {label}
        </button>
      ))}
    </aside>
  )
}