import { useEffect, useId, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import useAuth from '../hooks/useAuth'

export default function AdminLogin() {
  const id = useId()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (user?.role === 'admin') {
      navigate(location.state?.from?.startsWith('/admin') ? location.state.from : '/admin', { replace:true })
    }
  }, [user, navigate, location.state])

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const account = await login(form)
      if (account.role !== 'admin') {
        setError('This account does not have administrator access.')
        toast.error('This account is not an administrator.')
        return
      }
      toast.success('Administrator sign-in successful.')
      const requested = location.state?.from
      navigate(requested && requested.startsWith('/admin') ? requested : '/admin', { replace: true })
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Could not verify administrator credentials.'
      setError(message)
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#1d1d1a] text-[#1d1d1a] grid md:grid-cols-[1.05fr_.95fr]">
      <section className="hidden md:flex flex-col justify-between p-12 text-[#f6f3ec] bg-[linear-gradient(rgba(29,29,26,.18),rgba(29,29,26,.78)),url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=88')] bg-cover bg-center">
        <Link to="/" className="text-xl tracking-[.34em] font-semibold text-white no-underline">VELORA</Link>
        <div><p className="eyebrow text-[#d7d1c2]">Private administration</p><h1 className="text-5xl mt-4 max-w-md text-white">Store operations,<br/>considered carefully.</h1></div>
      </section>
      <section className="bg-[#f7f5ef] grid place-items-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm">
          <div className="size-12 border border-[#d6d0c1] rounded-full grid place-items-center mb-6"><ShieldCheck size={21}/></div>
          <p className="eyebrow text-[#77766e]">Administrator access</p>
          <h1 className="text-4xl mt-3 mb-8">Sign in</h1>
          {error && <p className="text-sm border border-red-200 bg-red-50 text-red-700 px-4 py-3 mb-5 rounded-sm">{error}</p>}
          <label htmlFor={`${id}-email`} className="block text-xs mb-2 uppercase tracking-[.12em]">Email address</label>
          <input id={`${id}-email`} type="email" required autoComplete="username" value={form.email} onChange={(event)=>setForm({...form,email:event.target.value})} className="w-full h-12 border border-[#d3cec1] bg-white px-4 mb-5" />
          <label htmlFor={`${id}-password`} className="block text-xs mb-2 uppercase tracking-[.12em]">Password</label>
          <input id={`${id}-password`} type="password" required autoComplete="current-password" value={form.password} onChange={(event)=>setForm({...form,password:event.target.value})} className="w-full h-12 border border-[#d3cec1] bg-white px-4" />
          <button disabled={submitting} className="btn w-full mt-6">{submitting?'Verifying…':'Sign in to administration'}</button>
          <Link to="/" className="block text-center text-xs text-[#77766e] mt-5 no-underline">Return to VELORA store</Link>
        </form>
      </section>
    </main>
  )
}
