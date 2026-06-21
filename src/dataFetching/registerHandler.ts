'use server'

import { API_URL } from './api.config'

export async function register(name: string, username: string, password: string) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, username, password })
  }).then((r) => r.json())

  if (!res || res.status?.error) {
    return { error: true, message: res?.message || 'Registration failed' }
  }
  return { error: false, userId: res.result?.userId }
}