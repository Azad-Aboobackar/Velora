import { useId, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import useAuth from '../hooks/useAuth'

export default function Login() {
  const id = useId()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const user = await login(form)
      toast.success(`Welcome back${user.name ? `, ${user.name}` : ''}!`)
      const requested = location.state?.from
      if (requested) navigate(requested, { replace: true })
      else navigate(user.role === 'admin' ? '/admin' : '/', { replace: true })
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Could not sign you in. Please check your email and password.'
      setError(message)
      toast.error(message)
    }
  }

  return (
    <main className="min-h-screen grid md:grid-cols-[1.05fr_.95fr] bg-[#f7f5ef]">
      <section className="hidden md:flex flex-col justify-between p-12 text-white bg-[linear-gradient(rgba(29,29,26,.12),rgba(29,29,26,.72)),url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=88')] bg-cover bg-center">
        <Link to="/" className="text-xl tracking-[.34em] font-semibold text-white no-underline">VELORA</Link>
        <div><p className="eyebrow text-[#e5dfd2]">Welcome back</p><h1 className="text-5xl mt-4 max-w-md text-white">Your collection<br/>awaits.</h1></div>
      </section>
      <section className="grid place-items-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm">
          <p className="eyebrow">Welcome back</p>
          <h1 className="text-4xl mt-3 mb-8">Sign in</h1>
          {error && <p className="text-sm border border-red-200 bg-red-50 text-red-700 px-4 py-3 mb-5 rounded-sm">{error}</p>}
          <label htmlFor={`${id}-email`} className="block text-sm mb-2">Email</label>
          <input id={`${id}-email`} type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full h-12 border border-[#d3cec1] bg-white px-4 mb-5" />
          <label htmlFor={`${id}-password`} className="block text-sm mb-2">Password</label>
          <input id={`${id}-password`} type="password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="w-full h-12 border border-[#d3cec1] bg-white px-4" />
          <button className="btn w-full mt-6">Sign in</button>
          <p className="text-sm mt-5">New to VELORA? <Link to="/register">Create an account</Link></p>
        </form>
      </section>
    </main>
  )
}
