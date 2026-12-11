const API_URL = 'http://localhost:5000/api/grammar'

export async function getGrammarProgress() {
  const response = await fetch(`${API_URL}/progress`, {
    method: 'GET',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to load grammar progress')
  }

  return data.completed
}

export async function completeGrammarLesson(lessonId) {
  const response = await fetch(`${API_URL}/progress`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ lessonId })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to complete lesson')
  }

  return data
}

export async function uncompleteGrammarLesson(lessonId) {
  const response = await fetch(`${API_URL}/progress/${lessonId}`, {
    method: 'DELETE',
    credentials: 'include'
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update lesson')
  }

  return data
}