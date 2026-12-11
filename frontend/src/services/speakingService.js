const API_URL = 'http://localhost:5000/api/speaking'

export async function getSpeakingSessions() {
  const response = await fetch(API_URL, {
    method: 'GET',
    credentials: 'include',
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to load speaking sessions.')
  }

  return data.sessions || []
}