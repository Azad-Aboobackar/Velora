import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import useAuth from '../hooks/useAuth'

export default function Register() {
  const id = useId()
  const [form, setForm] = useState({ name:'', email:'', password:'', confirmPassword:'' })
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    if (form.password !== form.confirmPassword) {
      const message = 'Passwords do not match.'
      setError(message); toast.error(message); return
    }
    try {
      await register(form)
      toast.success('Your VELORA account is ready. Welcome!')
      navigate('/')
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'Could not create your account. Please try again.'
      setError(message); toast.error(message)
    }
  }

  const field = (key, label, type='text') => <><label htmlFor={`${id}-${key}`} className="block text-xs uppercase tracking-[.12em] mb-2">{label}</label><input id={`${id}-${key}`} type={type} required value={form[key]} onChange={(event)=>setForm({...form,[key]:event.target.value})} className="w-full h-12 border border-[#d3cec1] bg-white px-4 mb-4" /></>

  return (
    <main className="min-h-screen grid md:grid-cols-[1.05fr_.95fr] bg-[#f7f5ef]">
      <section className="hidden md:flex flex-col justify-between p-12 text-white bg-[linear-gradient(rgba(29,29,26,.12),rgba(29,29,26,.72)),url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=88')] bg-cover bg-center">
        <Link to="/" className="text-xl tracking-[.34em] font-semibold text-white no-underline">VELORA</Link>
        <div><p className="eyebrow text-[#e5dfd2]">Membership</p><h1 className="text-5xl mt-4 max-w-md text-white">A considered<br/>way to shop.</h1></div>
      </section>
      <section className="grid place-items-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm">
          <p className="eyebrow text-[#77766e]">Join VELORA</p>
          <h1 className="text-4xl mt-3 mb-8">Create account</h1>
          {error && <p className="text-sm border border-red-200 bg-red-50 text-red-700 px-4 py-3 mb-5 rounded-sm">{error}</p>}
          {field('name','Full name')}
          {field('email','Email','email')}
          {field('password','Password','password')}
          {field('confirmPassword','Confirm password','password')}
          <button className="btn w-full">Create account</button>
          <p className="text-sm mt-5">Already have an account? <Link to="/login">Sign in</Link></p>
        </form>
      </section>
    </main>
  )
}
