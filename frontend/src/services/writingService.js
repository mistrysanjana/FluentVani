
const API_URL = 'http://localhost:5000/api/writing'

// Save a writing session
export async function saveWritingSession(session) {
  const response = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(session),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to save writing session.')
  }

  return data.session
}

// Get all writing sessions
export async function getWritingSessions() {
  const response = await fetch(API_URL, {
    method: 'GET',
    credentials: 'include',
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to load writing sessions.')
  }

  return data.sessions || []
}

// Delete a writing session
export async function deleteWritingSession(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to delete writing session.')
  }

  return data
}
