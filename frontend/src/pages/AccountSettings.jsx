
import { Link } from 'react-router-dom'
import { ArrowLeft, UserRound, Mail, LockKeyhole, Trash2 } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import { useAuth } from '../context/AuthContext'
import './AccountSettings.css'

function AccountSettings() {
  const { user } = useAuth()

  return (
    <div className="account-settings-page">
      <header className="account-settings-header">
        <BrandLogo />

        <Link to="/dashboard" className="account-settings-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </header>

      <main className="account-settings-content">
        <div className="account-settings-heading">
          <p>ACCOUNT MANAGEMENT</p>
          <h1>Account Settings</h1>
          <span>Manage your FluentVani account information and security.</span>
        </div>

        <section className="account-settings-card">
          <h2>Personal Information</h2>

          <div className="account-settings-item">
            <UserRound size={20} />
            <div>
              <span>Full Name</span>
              <strong>{user?.full_name || 'Not available'}</strong>
            </div>
            <Link to="/profile">Edit</Link>
          </div>

          <div className="account-settings-item">
            <Mail size={20} />
            <div>
              <span>Email Address</span>
              <strong>{user?.email || 'Not available'}</strong>
            </div>
          </div>
        </section>

        <section className="account-settings-card">
          <h2>Security</h2>

          <div className="account-settings-item">
            <LockKeyhole size={20} />
            <div>
              <span>Password</span>
              <strong>Keep your account secure</strong>
            </div>
            <Link to="/change-password">Change</Link>
          </div>
        </section>

        <section className="account-settings-card account-danger-card">
          <h2>Danger Zone</h2>

          <div className="account-settings-item">
            <Trash2 size={20} />
            <div>
              <span>Delete Account</span>
              <strong>Permanently delete your account and data.</strong>
            </div>
            <button type="button" disabled>
              Delete
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default AccountSettings
