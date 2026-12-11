
const API_URL = 'http://localhost:5000/api/listening'

// Save a listening session
export async function saveListeningSession(session) {
  const response = await fetch(`${API_URL}/sessions`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(session)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to save listening session.')
  }

  return data.session
}

// Get listening history
export async function getListeningSessions() {
  const response = await fetch(`${API_URL}/sessions`, {
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to retrieve listening sessions.')
  }

  return data.sessions
}

// Delete a listening session
export async function deleteListeningSession(id) {
  const response = await fetch(`${API_URL}/sessions/${id}`, {
    method: 'DELETE',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to delete listening session.')
  }

  return data
}

// Get saved vocabulary
export async function getSavedListeningWords() {
  const response = await fetch(`${API_URL}/words`, {
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to retrieve saved words.')
  }

  return data.words
}

// Save a vocabulary word
export async function saveListeningWord(word) {
  const response = await fetch(`${API_URL}/words`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ word })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to save vocabulary word.')
  }

  return data.word
}

// Delete a vocabulary word
export async function deleteListeningWord(id) {
  const response = await fetch(`${API_URL}/words/${id}`, {
    method: 'DELETE',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to delete vocabulary word.')
  }

  return data
}

// Get daily challenge progress
export async function getDailyListeningProgress() {
  const response = await fetch(`${API_URL}/daily`, {
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to retrieve daily progress.')
  }

  return data.progress
}

// Mark today's challenge as completed
export async function completeDailyListeningChallenge() {
  const response = await fetch(`${API_URL}/daily`, {
    method: 'POST',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to save daily progress.')
  }

  return data.progress
}
