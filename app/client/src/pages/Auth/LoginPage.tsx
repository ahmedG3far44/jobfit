import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { ApiError } from '@/lib/api/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SEO } from '@/components/common/SEO'

const DEMO_USERS = {
  admin: { email: 'admin@jobfit.demo', password: 'Admin@123456' },
  user: { email: 'user@jobfit.demo', password: 'User@123456' },
} as const

type FieldErrors = { email?: string; password?: string }

function validate(values: { email: string; password: string }): FieldErrors {
  const errors: FieldErrors = {}
  const email = values.email.trim()
  if (!email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address'
  if (!values.password) errors.password = 'Password is required'
  return errors
}

export function LoginPage() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/dashboard" replace />

  const handleLogin = async (nextEmail: string, nextPassword: string) => {
    setError('')
    const nextValues = { email: nextEmail, password: nextPassword }
    const errors = validate(nextValues)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setLoading(true)
    try {
      await login(nextEmail.trim(), nextPassword)
    } catch (err) {
      if (err instanceof ApiError && err.fields) {
        setFieldErrors({
          email: err.fields.email,
          password: err.fields.password,
        })
      }
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleLogin(email, password)
  }

  const handleDemoLogin = async (type: keyof typeof DEMO_USERS) => {
    const creds = DEMO_USERS[type]
    setEmail(creds.email)
    setPassword(creds.password)
    await handleLogin(creds.email, creds.password)
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <SEO title="Sign In" description="Sign in to your JobFit account to manage your resumes and generate AI-optimized versions." />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }))
                }}
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                autoComplete="email"
                required
              />
              {fieldErrors.email && (
                <p id="email-error" className="text-sm text-destructive">{fieldErrors.email}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }))
                }}
                aria-invalid={!!fieldErrors.password}
                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                autoComplete="current-password"
                required
              />
              {fieldErrors.password && (
                <p id="password-error" className="text-sm text-destructive">{fieldErrors.password}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-4 space-y-2">
            <p className="text-center text-xs text-muted-foreground">Try a demo account</p>
            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" disabled={loading} onClick={() => handleDemoLogin('admin')}>
                Login as Admin
              </Button>
              <Button type="button" variant="outline" disabled={loading} onClick={() => handleDemoLogin('user')}>
                Login as User
              </Button>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link to="/auth/register" className="text-primary underline-offset-4 hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
