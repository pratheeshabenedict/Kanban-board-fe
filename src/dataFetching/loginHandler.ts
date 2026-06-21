'use server'

import { cookies } from 'next/headers'
import { API_URL } from './api.config'

async function handleLogin(username: string, password: string) {
	return fetch(`${API_URL}/auth/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			username,
			password
		})
	}).then((res) => res.json())
}

export async function handleRefreshToken(refreshToken: string) {
	return fetch(`${API_URL}/refresh`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({
			refreshToken
		})
	}).then((res) => res.json())
}

async function setTokensAsCookie(token: string, refreshToken: string , userId : number ) {
	const nextCookies = await cookies()
	const oneDayMs = 24 * 60 * 60 * 1000
	const expiryDate = new Date(Date.now() + oneDayMs)

	nextCookies.set('authToken', token, {
		path: '/',
		httpOnly: true,
		maxAge: oneDayMs
	})
	nextCookies.set('refreshToken', refreshToken, {
		path: '/',
		httpOnly: true,
		maxAge: oneDayMs
	})
	nextCookies.set('tokenExpiryDate', expiryDate.toISOString(), {
		path: '/',
		httpOnly: true,
		maxAge: oneDayMs
	})

	nextCookies.set('userId', userId.toString(), {
    path: '/',
    httpOnly: false,
    maxAge: oneDayMs
  })
	return
}

export async function login(username: string, password: string) {
	const loginRes = await handleLogin(username, password)
	if (
		!loginRes ||
		loginRes.status?.error ||
		!loginRes.result?.accessToken ||
		!loginRes.result?.refreshToken
	) {
		return { error: true, message: loginRes?.message || 'Login failed' }
	}
	await setTokensAsCookie(
		loginRes.result.accessToken,
		loginRes.result.refreshToken,
		loginRes.result.userId  
	)
	return {
		token: loginRes.result.accessToken,
		refreshToken: loginRes.result.refreshToken,
		error: false
	}
}

export async function getAuthToken() {
	const nextCookies = await cookies()
	const tokenCookie = nextCookies.get('authToken')
	const expiryDateCookie = nextCookies.get('tokenExpiryDate')
	const refreshTokenCookie = nextCookies.get('refreshToken')
	if (
		!tokenCookie ||
		new Date(expiryDateCookie?.value || '').getTime() - new Date().getTime() <=
		1000 * 60 * 30
	) {
		const refreshedTokens = await handleRefreshToken(
			refreshTokenCookie?.value || ''
		)
		if (refreshedTokens?.status?.error) {
			return {
				token: ''
			}
		}
		await setTokensAsCookie(
			refreshedTokens.accessToken,
			refreshedTokens.refreshToken,
			refreshedTokens.result.userId  
		)
		return {
			token: refreshedTokens.accessToken,
			refreshToken: refreshedTokens.refreshToken
		}
	}
	return {
		token: tokenCookie?.value,
		refreshToken: refreshTokenCookie?.value,
		expiry: expiryDateCookie?.value
	}
}

export async function logout() {
	const nextCookies = await cookies()
	nextCookies.set('authToken', '', {
		path: '/',
		httpOnly: true,
		maxAge: 0
	})
	nextCookies.set('refreshToken', '', {
		path: '/',
		httpOnly: true,
		maxAge: 0
	})
	nextCookies.set('tokenExpiryDate', '', {
		path: '/',
		httpOnly: true,
		maxAge: 0
	})
	return
}
