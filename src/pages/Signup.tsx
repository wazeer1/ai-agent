import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Input } from '@/components/forms/Input'
import { Button } from '@/components/ui/Button'

const signupSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  acceptTerms: z.literal(true, { errorMap: () => ({ message: 'You must accept terms' }) }),
})

type SignupFormInputs = z.infer<typeof signupSchema>

export default function Signup() {
  const { signup, isAuthenticated, isSignupLoading } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormInputs>({
    resolver: zodResolver(signupSchema),
  })

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const onSubmit = async (data: SignupFormInputs) => {
    const res = await signup({ ...data, acceptTerms: true })
    if (!res.success) setErrorMessage(res.error || 'Signup failed')
  }

  return (
    <div className="max-w-md mx-auto my-16 p-8 bg-card rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-8">Create an Account</h2>
      {errorMessage && (
        <div className="mb-4 text-sm text-red-600">{errorMessage}</div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input label="Full Name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
        <label className="flex items-center space-x-2">
          <input type="checkbox" {...register('acceptTerms')} />
          <span>I accept the Terms of Service</span>
        </label>
        {errors.acceptTerms && <p className="text-red-600 text-sm">{errors.acceptTerms.message}</p>}
        <Button type="submit" loading={isSubmitting || isSignupLoading} disabled={isSubmitting || isSignupLoading} className="w-full">
          Sign Up
        </Button>
      </form>
      <p className="mt-6 text-center text-sm">
        Already have an account? <Link to="/auth/login" className="text-primary">Log in</Link>
      </p>
    </div>
  )
}
