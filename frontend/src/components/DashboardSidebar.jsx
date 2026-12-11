
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  PenLine,
  Mic2,
  Headphones,
  BookOpen,
  Leaf,
  ArrowRight
} from 'lucide-react'

import BrandLogo from './BrandLogo'
import '../pages/Dashboard.css'

function DashboardSidebar() {
  const location = useLocation()

  const navigation = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Writing Studio', path: '/writing-studio', icon: PenLine },
    { label: 'Speaking Studio', path: '/speaking-studio', icon: Mic2 },
    { label: 'Listening Studio', path: '/listening-studio', icon: Headphones },
    { label: 'Grammar & Vocabulary', path: '/grammar-vocabulary', icon: BookOpen }
  ]

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-group">
        <p className="sidebar-label">WORKSPACE</p>

        <div className="dashboard-brand">
          <BrandLogo variant="dashboard" />
        </div>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`dashboard-nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <div className="tip-heading">
            <Leaf size={19} />
            <span>A little reminder</span>
          </div>

          <h3>Progress takes practice.</h3>
          <p>
            Show up every day. Your confidence will grow with every lesson.
          </p>
        </div>

        <Link to="/" className="sidebar-home-link">
          <ArrowRight size={17} />
          <span>Back to website</span>
        </Link>
      </div>
    </aside>
  )
}

export default DashboardSidebar
