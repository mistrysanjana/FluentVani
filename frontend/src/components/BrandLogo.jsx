import { Link } from 'react-router-dom'
import './BrandLogo.css'

function BrandLogo({ variant = 'default' }) {
  return (
    <Link
      to="/"
      className={`brand-logo brand-logo-${variant}`}
      aria-label="FluentVani Home"
    >
      <span className="brand-logo-icon">fv.</span>
      <span className="brand-logo-text">FluentVani</span>
    </Link>
  )
}

export default BrandLogo