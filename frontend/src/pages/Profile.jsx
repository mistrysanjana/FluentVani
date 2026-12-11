
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, UserRound, Pencil, X, Check } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import { Camera, Edit2 } from 'lucide-react';
import "./Profile.css";


function Profile() {
  const navigate = useNavigate()
  const { user: authUser, setUser: setAuthUser } = useAuth()
  const [uploading, setUploading] = useState(false)
  const [imageMessage, setImageMessage] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
  const [previewImage, setPreviewImage] = useState('')

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [fullName, setFullName] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    let isMounted = true

    async function fetchProfile() {
      try {
        const response = await fetch(
          'http://localhost:5000/api/auth/me',
          {
            method: 'GET',
            credentials: 'include'
          }
        )

        if (!response.ok) {
          navigate('/login', { replace: true })
          return
        }

        const data = await response.json()

        if (isMounted) {
          setUser(data.user)
          setAuthUser(data.user)
          setFullName(data.user.full_name)
        }
      } catch (error) {
        console.error('Profile loading failed:', error)
        navigate('/login', { replace: true })
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProfile()

    return () => {
      isMounted = false
    }
  }, [navigate])
function handleImageUpload(event) {
  const file = event.target.files[0]

  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

  if (!allowedTypes.includes(file.type)) {
    setImageMessage('Please select a JPG, PNG or WEBP image.')
    event.target.value = ''
    return
  }

  if (file.size > 2 * 1024 * 1024) {
    setImageMessage('Image size must be less than 2 MB.')
    event.target.value = ''
    return
  }

  if (previewImage) {
    URL.revokeObjectURL(previewImage)
  }

  setSelectedImage(file)
  setPreviewImage(URL.createObjectURL(file))
  setImageMessage('')
  event.target.value = ''
}
async function handleSaveImage() {
  if (!selectedImage) return

  const formData = new FormData()
  formData.append('profileImage', selectedImage)

  try {
    setUploading(true)
    setImageMessage('')

    const response = await fetch(
      'http://localhost:5000/api/auth/upload-profile-picture',
      {
        method: 'POST',
        credentials: 'include',
        body: formData
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Image upload failed.')
    }

    setUser(data.user)
    setAuthUser(data.user)
    setSelectedImage(null)
    URL.revokeObjectURL(previewImage)
    setPreviewImage('')
    setImageMessage('Profile picture updated successfully!')
  } catch (error) {
    setImageMessage(error.message || 'Unable to upload image.')
  } finally {
    setUploading(false)
  }
}

function handleCancelImage() {
  if (previewImage) {
    URL.revokeObjectURL(previewImage)
  }

  setSelectedImage(null)
  setPreviewImage('')
  setImageMessage('')
}

  function handleCancel() {
    setFullName(user.full_name)
    setIsEditing(false)
    setMessage('')
  }

  async function handleSave() {
    if (fullName.trim().length < 2 || fullName.trim().length > 100) {
      setMessage('Name must contain between 2 and 100 characters.')
      setMessageType('error')
      return
    }

    try {
      setSaving(true)
      setMessage('')

      const response = await fetch(
        'http://localhost:5000/api/auth/profile',
        {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName: fullName.trim()
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update profile.')
      }

      setUser(prevUser => ({
        ...prevUser,
        ...data.user
      }))

      setAuthUser(prevUser => ({
        ...prevUser,
        ...data.user
      }))

      setFullName(data.user.full_name)
      setIsEditing(false)
      setMessage('Your profile has been updated successfully!')
      setMessageType('success')

    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.')
      setMessageType('error')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !user) {
    return null
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <BrandLogo />

        <Link to="/dashboard" className="profile-back-link">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </header>

      <main className="profile-content">
        <div className="profile-page-heading">
          <p>YOUR ACCOUNT</p>
          <h1>My Profile</h1>
          <span>Manage your personal information and account details.</span>
        </div>

        <section className="profile-card">
  <div className="profile-avatar-wrapper">
    <div className="profile-avatar">
      {previewImage ? (
  <img
    src={previewImage}
    alt="Profile Preview"
    className="profile-avatar-image"
  />
) : user.profile_image ? (
  <img
    src={`http://localhost:5000${user.profile_image}`}
    alt="Profile"
    className="profile-avatar-image"
  />
) : (
  <Camera size={32} />
)}
    </div>
  </div>

  <div className="profile-user-heading">
    <h2>{user.full_name}</h2>
    <p>{user.email}</p>
  </div>

  <label className="profile-avatar-edit" title="Change profile picture">
    <Edit2 size={18} />
    <input
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={handleImageUpload}
      disabled={uploading}
      hidden
    />
  </label>
</section>
{previewImage && (
  <div className="profile-image-preview-actions">
    <button
      type="button"
      className="profile-cancel-button"
      onClick={handleCancelImage}
      disabled={uploading}
    >
      Cancel
    </button>

    <button
      type="button"
      className="profile-save-button"
      onClick={handleSaveImage}
      disabled={uploading}
    >
      {uploading ? 'Uploading...' : 'Save Photo'}
    </button>
  </div>
)}

        {imageMessage && (
            <p className={`profile-message ${
                imageMessage.includes('successfully') ? 'success' : 'error'
        }`}>
            {imageMessage}
            </p>
    )}

        <section className="profile-details-card">
          <div className="profile-details-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Update your basic account information.</p>
            </div>

            {!isEditing && (
              <button
                type="button"
                className="profile-edit-button"
                onClick={() => {
                  setFullName(user.full_name)
                  setIsEditing(true)
                  setMessage('')
                }}
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-field">
            <label htmlFor="profile-full-name">Full Name</label>

            {isEditing ? (
              <input
                id="profile-full-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                maxLength={100}
                placeholder="Enter your full name"
              />
            ) : (
              <p>{user.full_name}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <p>{user.email}</p>
          </div>

          {message && (
            <p className={`profile-message ${messageType}`}>
              {message}
            </p>
          )}

          {isEditing && (
            <div className="profile-edit-actions">
              <button
                type="button"
                className="profile-cancel-button"
                onClick={handleCancel}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="button"
                className="profile-save-button"
                onClick={handleSave}
                disabled={saving}
              >
                <Check size={16} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Profile
