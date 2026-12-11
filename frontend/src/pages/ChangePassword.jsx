
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, LockKeyhole, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import './ChangePassword.css'

function ChangePassword() {
  const navigate = useNavigate()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  function togglePassword(field) {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')

    if (newPassword.length < 8) {
      setMessage('New password must contain at least 8 characters.')
      setMessageType('error')
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage('New password and confirm password do not match.')
      setMessageType('error')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/auth/change-password',
        {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            currentPassword,
            newPassword
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to change password.')
      }

      setMessage(data.message)
      setMessageType('success')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')

    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="change-password-page">
      <header className="change-password-header">
        <BrandLogo />
        <Link to="/dashboard" className="change-password-back">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </header>

      <main className="change-password-content">
        <div className="change-password-heading">
          <div className="change-password-icon">
            <LockKeyhole size={28} />
          </div>
          <p>ACCOUNT SECURITY</p>
          <h1>Change Password</h1>
          <span>Keep your FluentVani account secure with a strong password.</span>
        </div>

        <section className="change-password-card">
          <form onSubmit={handleSubmit}>
            <div className="password-field">
              <label htmlFor="current-password">Current Password</label>
              <div className="password-input-wrapper">
                <input
                  id="current-password"
                  type={showPasswords.current ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                />
                <button type="button" onClick={() => togglePassword('current')}>
                  {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="password-field">
              <label htmlFor="new-password">New Password</label>
              <div className="password-input-wrapper">
                <input
                  id="new-password"
                  type={showPasswords.new ? 'text' : 'password'}
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  minLength={8}
                  required
                />
                <button type="button" onClick={() => togglePassword('new')}>
                  {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <small>Password must contain at least 8 characters.</small>
            </div>

            <div className="password-field">
              <label htmlFor="confirm-password">Confirm New Password</label>
              <div className="password-input-wrapper">
                <input
                  id="confirm-password"
                  type={showPasswords.confirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                />
                <button type="button" onClick={() => togglePassword('confirm')}>
                  {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {message && (
              <div className={`change-password-message ${messageType}`}>
                {messageType === 'success'
                  ? <CheckCircle size={18} />
                  : <AlertCircle size={18} />}
                <span>{message}</span>
              </div>
            )}

            <button
              type="submit"
              className="change-password-submit"
              disabled={loading}
            >
              {loading ? 'Updating Password...' : 'Update Password'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default ChangePassword
