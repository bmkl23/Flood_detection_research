// All API calls and response parsing live here.
// The Postman collection has no saved responses, so the readers below accept
// several common field names. Adjust them once you know the real shapes.
const BASE = import.meta.env.VITE_API_BASE || '/api'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function request(path, { method = 'GET', body, token } = {}) {
  let res
  try {
    res = await fetch(BASE + path, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and try again.', 0)
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const msg = data?.message || data?.error || data?.detail
    throw new ApiError(typeof msg === 'string' ? msg : `Request failed (${res.status})`, res.status)
  }
  return data
}

export const register = (body) => request('/auth/register', { method: 'POST', body })

export async function login(body) {
  const data = await request('/auth/login', { method: 'POST', body })
  const d = data?.data ?? data
  const token = d?.access_token || d?.accessToken || d?.token || d?.tokens?.access_token
  if (!token) throw new ApiError('Login worked but no token was found in the response.', 200)
  return token
}

// GET /scenarios returns { scenarios: [{ scenario, state, best_action }], actions: [...] }
// best_action and the state values are deliberately not passed to the UI,
// so participants are not influenced by the model's answer.
export async function getScenarios(token) {
  const data = await request('/scenarios', { token })
  const actions = (data?.actions || []).map((a) => ({ id: a._id, name: a.name, description: a.description }))
  if (!actions.length) return []
  return (data.scenarios || [])
    .filter((s) => s.state?._id)
    .map((s) => ({ id: s.state._id, text: s.scenario || '', actions }))
}

export const submitScore = (token, state_id, action_scores) =>
  request('/score', { method: 'POST', token, body: { state_id, action_scores } })

export const sendFeedback = (token, feedback) =>
  request('/feedback', { method: 'POST', token, body: { feedback } })
