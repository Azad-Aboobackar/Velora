import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, Menu, ShoppingBag, User } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import useAuth from '../../hooks/useAuth'
import useCart from '../../hooks/useCart'

export function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const { user, logout } = useAuth()
  const { items } = useCart()
  const navigate = useNavigate()
  const count = items.reduce((total, item) => total + item.quantity, 0)

  const signOut = async () => {
    await logout()
    setAccountOpen(false)
    toast.success('Signed out successfully.')
    navigate('/')
  }

  return (
    <div>
      <div className="bg-[#1d1d1a] text-[#eeeae0] text-center text-[11px] tracking-[.08em] py-2.5 px-4">
        Complimentary shipping on orders over ₹999 · Easy 7-day returns
      </div>
      <header className="sticky top-0 z-40 border-b border-[#dfdacd] bg-[#f7f5ef]/95 backdrop-blur-xl">
        <div className="container-page h-20 flex items-center justify-between">
          <button className="md:hidden border-0 bg-transparent p-1" onClick={() => setOpen(!open)} aria-label="Open menu"><Menu size={22} /></button>
          <Link to="/" className="text-[25px] tracking-[.34em] font-semibold text-[#1d1d1a] no-underline">VELORA</Link>
          <nav className={`${open ? 'flex' : 'hidden'} md:flex absolute md:static left-0 top-full w-full md:w-auto flex-col md:flex-row gap-7 bg-[#f7f5ef] border-b md:border-0 p-6 md:p-0`}>
            <Link className="text-[13px] no-underline text-[#1d1d1a]" to="/products" onClick={() => setOpen(false)}>Shop</Link>
            <Link className="text-[13px] no-underline text-[#1d1d1a]" to="/products?category=Men" onClick={() => setOpen(false)}>Men</Link>
            <Link className="text-[13px] no-underline text-[#1d1d1a]" to="/products?category=Women" onClick={() => setOpen(false)}>Women</Link>
          </nav>
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button onClick={() => setAccountOpen(!accountOpen)} className="border-0 bg-transparent p-1 flex items-center gap-1 text-[#1d1d1a]" aria-label="Open account menu">
                  <User size={20} /><ChevronDown size={13} />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-10 w-64 border border-[#ded9cd] bg-[#fbfaf7] shadow-[0_18px_50px_rgba(29,29,26,.14)] p-2 z-50">
                    <div className="px-3 py-3 border-b border-[#eeeade]">
                      <p className="text-sm font-semibold text-[#1d1d1a]">{user.name}</p>
                      <p className="text-xs text-[#77766e] mt-1 truncate">{user.email}</p>
                    </div>
                    {user.role === 'admin' ? (
                      <button onClick={() => { navigate('/admin'); setAccountOpen(false) }} className="w-full text-left px-3 py-3 text-sm bg-transparent border-0 hover:bg-[#f1eee5]">Admin dashboard</button>
                    ) : (
                      <button onClick={() => { navigate('/orders'); setAccountOpen(false) }} className="w-full text-left px-3 py-3 text-sm bg-transparent border-0 hover:bg-[#f1eee5]">My orders</button>
                    )}
                    <button onClick={signOut} className="w-full text-left px-3 py-3 text-sm bg-transparent border-0 flex items-center gap-2 hover:bg-[#f1eee5] text-[#7a443b]"><LogOut size={15}/>Sign out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-[#1d1d1a]" aria-label="Sign in"><User size={20} /></Link>
            )}
            <Link to="/cart" className="relative text-[#1d1d1a]" aria-label="Shopping bag">
              <ShoppingBag size={21} />
              {count > 0 && <span className="absolute -top-2 -right-2 size-5 rounded-full bg-[#1d1d1a] text-white text-[10px] grid place-items-center">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="mt-24 border-t border-[#ded9cd] bg-[#ebe6da]">
        <div className="container-page py-16 grid md:grid-cols-[2fr_1fr_1fr] gap-10">
          <div><p className="text-xl tracking-[.32em] font-semibold mb-4">VELORA</p><p className="text-sm text-[#77766e] max-w-sm leading-6">Considered objects for everyday life. Modern lifestyle, accessories and home essentials.</p></div>
          <div><p className="eyebrow mb-4">Explore</p><div className="flex flex-col gap-3 text-sm"><Link to="/products" className="text-[#1d1d1a] no-underline">Shop all</Link>{user?.role !== 'admin' && <Link to="/orders" className="text-[#1d1d1a] no-underline">My orders</Link>}</div></div>
          <div><p className="eyebrow mb-4">Client care</p><p className="text-sm">support@velora.test</p></div>
        </div>
      </footer>
    </div>
  )
}
