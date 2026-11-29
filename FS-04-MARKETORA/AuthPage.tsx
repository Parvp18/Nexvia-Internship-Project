import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { loginSchema, registerSchema } from '../lib/schemas'
import { useMarketoraStore } from '../stores/useMarketoraStore'

type AuthValues = { name?: string; email: string; password: string }

export function AuthPage() {
  const { mode = 'login' } = useParams()
  const navigate = useNavigate()
  const signInAs = useMarketoraStore((state) => state.signInAs)
  const [serverMessage, setServerMessage] = useState('')
  const { register, handleSubmit, formState: { errors }, setError } = useForm<AuthValues>()
  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot-password'
  const submit = (values: AuthValues) => {
    const result = isRegister ? registerSchema.safeParse(values) : loginSchema.safeParse(values)
    if (!result.success) { result.error.issues.forEach((issue) => setError(issue.path[0] as keyof AuthValues, { message: issue.message })); return }
    if (isForgot) { setServerMessage('If an account exists for that email, a reset link is on its way.'); return }
    signInAs('customer'); navigate('/account')
  }
  return <div className="auth-page"><div className="auth-art"><img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1300&q=90" alt="A quiet room with a sculptural chair" /><div className="auth-art-copy"><span className="eyebrow" style={{ color: 'rgba(255,255,255,.75)' }}>The MARKETORA way</span><h2 className="serif">A better kind of everyday.</h2></div></div><div className="auth-form-wrap"><div className="auth-form"><span className="eyebrow">{isForgot ? 'Account help' : isRegister ? 'Join the market' : 'Welcome back'}</span><h1 className="serif">{isForgot ? 'Reset your password.' : isRegister ? 'Make yourself at home.' : 'Good to see you.'}</h1><p>{isForgot ? 'Enter your email and we’ll help you get back in.' : isRegister ? 'Create an account to keep your wishlist, orders, and favourite makers close.' : 'Sign in to see your saved edit and latest orders.'}</p><form onSubmit={handleSubmit(submit)}>{isRegister && <div className="form-field"><label htmlFor="name">Your name</label><input id="name" {...register('name')} placeholder="Aarav Mehta" />{errors.name && <span className="form-error">{errors.name.message}</span>}</div>}<div className="form-field"><label htmlFor="email">Email address</label><input id="email" type="email" {...register('email')} placeholder="you@example.com" />{errors.email && <span className="form-error">{errors.email.message}</span>}</div>{!isForgot && <div className="form-field"><label htmlFor="password">Password</label><input id="password" type="password" {...register('password')} placeholder="At least 6 characters" />{errors.password && <span className="form-error">{errors.password.message}</span>}</div>}{serverMessage && <span className="form-error" style={{ display: 'block', color: 'var(--sage)' }}>{serverMessage}</span>}<button className="button" type="submit">{isForgot ? 'Send reset link' : isRegister ? 'Create my account' : 'Sign in'}</button></form>{!isRegister && !isForgot && <p style={{ textAlign: 'right', marginTop: 10 }}><Link to="/auth/forgot-password" style={{ color: 'var(--accent)', fontSize: '.73rem' }}>Forgot password?</Link></p>}<p className="auth-switch">{isForgot ? <>Remember it? <Link to="/auth/login">Back to sign in</Link></> : isRegister ? <>Already have an account? <Link to="/auth/login">Sign in</Link></> : <>New here? <Link to="/auth/register">Create an account</Link></>}</p><div className="role-switcher" style={{ margin: '30px auto 0', display: 'flex', justifyContent: 'center' }}><button type="button" onClick={() => { signInAs('customer'); navigate('/account') }}>Demo customer</button><button type="button" onClick={() => { signInAs('vendor'); navigate('/vendor') }}>Demo vendor</button><button type="button" onClick={() => { signInAs('admin'); navigate('/admin') }}>Demo admin</button></div></div></div></div>
}
