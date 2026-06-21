'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { redirect, useSearchParams } from 'next/navigation'
import { login } from '@/dataFetching/loginHandler'
import AuthLayout from '@/component/ui/AuthLayout'
import AuthLeftPanel from '@/component/ui/AuthLeftPanel'
import AuthRightPanel from '@/component/ui/AuthRightPanel'
import AuthInput from '@/component/ui/AuthInput'
import AuthButton from '@/component/ui/AuthButton'

export default function LoginClient() {
  const searchParams = useSearchParams()
  const next = searchParams.get('next')?.toString() || '/todo'
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const username = formData.get('username')?.toString() || ''
    const password = formData.get('password')?.toString() || ''
    const tokens = await login(username, password)
    setLoading(false)
    if (!tokens.error) {
      router.push(next)
    } else {
      setError(tokens.message || 'Invalid username or password')
    }
  }

  return (
    <AuthLayout>
      <AuthLeftPanel
        title="Sign in to your TODO"
        subtitle="Manage your tasks and progress with us :)"
      />

      <AuthRightPanel>
        <h1 className="text-[22px] font-medium text-gray-900 mb-1.5">Welcome back</h1>
        <p className="text-[13px] text-gray-500 mb-8">Enter your details to continue</p>

        <form onSubmit={handleSubmit} className="space-y-10">
          <AuthInput
            id="username"
            name="username"
            type="text"
            label="Username"
            placeholder="Enter your username"
            required
          />

          <AuthInput
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            required
          />

          {error && (
            <p className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <AuthButton type="submit" loading={loading} loadingText="Signing in…">
            Sign in
          </AuthButton>
        </form>

        <p className="mt-20 text-center text-[13px] text-gray-400">
          Don't have an account?{' '}
          <a href="/register" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </AuthRightPanel>
    </AuthLayout>
  )
}