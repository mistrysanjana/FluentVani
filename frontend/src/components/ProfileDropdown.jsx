
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  UserRound,
  ChevronDown,
  Settings,
  ShieldCheck,
  BookOpen,
  Bell,
  CircleHelp,
  LogOut
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './ProfileDropdown.css'

function ProfileDropdown() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileMenuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  async function handleLogout() {
    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/logout',
        {
          method: 'POST',
          credentials: 'include'
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Logout failed.')
      }

      logout()
      setIsProfileOpen(false)
      navigate('/', { replace: true })

    } catch (error) {
      console.error('Logout failed:', error)
      alert(error.message || 'Unable to log out. Please try again.')
    }
  }

  if (!user) return null

  return (
    <div className="profile-menu-container" ref={profileMenuRef}>
      <button
        type="button"
        className="dashboard-user"
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        aria-expanded={isProfileOpen}
        aria-haspopup="true"
      >
        <div className="user-avatar">
  {user.profile_image ? (
    <img
      src={`http://localhost:5000${user.profile_image}`}
      alt="Profile"
      className="profile-avatar-image"
    />
  ) : (
    <UserRound size={21} />
  )}
</div>

<div className="user-details">
  <strong>{user.full_name}</strong>
  <span>My learning space</span>
</div>

<ChevronDown
  size={18}
  className={isProfileOpen ? 'profile-chevron open' : 'profile-chevron'}
/>
</button>

{isProfileOpen && (
  <div className="profile-dropdown">
    <div className="dropdown-user-info">
      <strong>{user.full_name}</strong>
      <span>{user.email}</span>
    </div>

    <div className="dropdown-divider" />

    <Link
      to="/profile"
      className="dropdown-item"
      onClick={() => setIsProfileOpen(false)}
    >
      <UserRound size={18} />
      <span>My Profile</span>
    </Link>

    <Link
      to="/settings"
      className="dropdown-item"
      onClick={() => setIsProfileOpen(false)}
    >
      <Settings size={18} />
      <span>Account Settings</span>
    </Link>

    <Link
        to="/change-password"
        className="dropdown-item"
        onClick={() => setIsProfileOpen(false)}
        >
        <ShieldCheck size={18} />
        <span>Change Password</span>
    </Link>

    <Link
      to="/learning-preferences"
      className="dropdown-item"
      onClick={() => setIsProfileOpen(false)}
    >
      <BookOpen size={18} />
      <span>Learning Preferences</span>
    </Link>

    <Link
      to="/notifications"
      className="dropdown-item"
      onClick={() => setIsProfileOpen(false)}
    >
      <Bell size={18} />
      <span>Notifications</span>
    </Link>

    <Link
      to="/help"
      className="dropdown-item"
      onClick={() => setIsProfileOpen(false)}
    >
      <CircleHelp size={18} />
      <span>Help & Support</span>
    </Link>

    <div className="dropdown-divider" />

    <button
      type="button"
      className="dropdown-item dropdown-logout"
      onClick={handleLogout}
    >
      <LogOut size={18} />
      <span>Logout</span>
    </button>
  </div>
)}
</div>    
  )
}
export default ProfileDropdown
