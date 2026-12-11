
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ForgotPassword.css'
import BrandLogo from '../components/BrandLogo'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim()) {
      alert('Please enter your email address.')
      return
    }

    setSubmitted(true)
  }

  return (
    <main className="forgot-page">
      <section className="forgot-card">
        <div className="forgot-brand-spacing">
          <BrandLogo />
        </div> 

        <div className="forgot-icon" aria-hidden="true">
          ✉
        </div>

        {!submitted ? (
          <>
            <p className="forgot-eyebrow">ACCOUNT RECOVERY</p>

            <h1>Forgot your password?</h1>

            <p className="forgot-description">
              Don't worry! It happens. Enter the email address
              associated with your account and we'll help you
              reset your password.
            </p>

            <form onSubmit={handleSubmit} className="forgot-form">
              <label htmlFor="recovery-email">Email address</label>

              <input
                id="recovery-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit">
                Send reset instructions <span>↗</span>
              </button>
            </form>

            <p className="forgot-back">
              Remember your password? <Link to="/login">Back to login</Link>
            </p>
          </>
        ) : (
          <div className="forgot-success">
            <p className="forgot-eyebrow">REQUEST RECEIVED</p>

            <h1>Check your inbox</h1>

            <p className="forgot-description">
              Your reset request has been received for
              <strong> {email}</strong>.
              The actual password reset email will work once
              we connect the backend.
            </p>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
            >
              Try another email
            </button>

            <p className="forgot-back">
              <Link to="/login">Return to login</Link>
            </p>
          </div>
        )}
      </section>

      <p className="forgot-footer">
        © 2026 FluentVani. Your journey to confident English starts here.
      </p>
    </main>
  )
}

export default ForgotPassword
