'use client'

import { useState } from 'react'
import { redirect } from 'next/navigation'
import { register } from '@/dataFetching/registerHandler'
import AuthLayout from '@/component/ui/AuthLayout'
import AuthLeftPanel from '@/component/ui/AuthLeftPanel'
import AuthRightPanel from '@/component/ui/AuthRightPanel'
import AuthInput from '@/component/ui/AuthInput'
import AuthButton from '@/component/ui/AuthButton'

export default function RegisterClient() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name')?.toString() || ''
    const username = formData.get('username')?.toString() || ''
    const password = formData.get('password')?.toString() || ''
    const result = await register(name, username, password)
    setLoading(false)
    if (!result.error) {
      redirect('/login')
    } else {
      setError(result.message || 'Registration failed')
    }
  }

  return (
    <AuthLayout>
      <AuthLeftPanel
        title="Create your account"
        subtitle="Join us and start managing your tasks today :)"
      />

      <AuthRightPanel>
        <h1 className="text-[22px] font-medium text-gray-900 mb-1.5">Get started</h1>
        <p className="text-[13px] text-gray-500 mb-8">Fill in your details to create an account</p>

        <form onSubmit={handleSubmit} className="space-y-10">
          <AuthInput
            id="name"
            name="name"
            type="text"
            label="Full name"
            placeholder="Enter your name"
            required
          />

          <AuthInput
            id="username"
            name="username"
            type="text"
            label="Username"
            placeholder="Choose a username"
            required
          />

          <AuthInput
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="Create a password"
            required
          />

          {error && (
            <p className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <AuthButton type="submit" loading={loading} loadingText="Creating account…">
            Create account
          </AuthButton>
        </form>

        <p className="mt-20 text-center text-[13px] text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
      </AuthRightPanel>
    </AuthLayout>
  )
}