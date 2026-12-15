import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, Package, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import useAuth from '../../hooks/useAuth'

export default function AdminShell({ children, title, eyebrow }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const linkClass = ({ isActive }) => `flex items-center gap-3 px-4 py-3 text-sm no-underline border-l-2 transition ${isActive ? 'border-[#1d1d1a] bg-[#eeeade] text-[#1d1d1a] font-semibold' : 'border-transparent text-[#77766e] hover:text-[#1d1d1a] hover:bg-[#f4f1e8]'}`

  const signOut = async () => {
    await logout()
    toast.success('Signed out of administration.')
    navigate('/admin/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] py-6 md:py-8">
      <div className="container-page min-h-[650px] grid md:grid-cols-[220px_1fr] border border-[#ddd8ca] bg-[#fbfaf7] shadow-[0_18px_50px_rgba(29,29,26,.07)]">
        <aside className="border-b md:border-b-0 md:border-r border-[#ddd8ca] bg-[#f4f1e8] p-4 flex flex-col">
          <div className="px-2 py-4 mb-3"><p className="eyebrow text-[#77766e]">VELORA</p><p className="font-semibold mt-2">Administration</p></div>
          <nav className="flex md:flex-col gap-1 overflow-x-auto">
            <NavLink to="/admin" end className={linkClass}><LayoutDashboard size={17}/>Overview</NavLink>
            <NavLink to="/admin/products" className={linkClass}><Package size={17}/>Products</NavLink>
            <NavLink to="/admin/orders" className={linkClass}><ShoppingCart size={17}/>Orders</NavLink>
          </nav>
          <div className="mt-auto border-t border-[#ddd8ca] pt-4 px-2">
            <p className="text-xs font-semibold">{user?.name}</p><p className="text-[11px] text-[#77766e] mt-1 truncate">{user?.email}</p>
            <button onClick={signOut} className="mt-4 w-full flex items-center gap-2 border-0 bg-transparent px-0 py-2 text-sm text-[#7a443b]"><LogOut size={15}/>Sign out</button>
          </div>
        </aside>
        <section className="p-5 md:p-8 min-w-0">
          <div className="mb-7"><p className="eyebrow text-[#77766e]">{eyebrow}</p><h1 className="text-4xl mt-2">{title}</h1></div>
          {children}
        </section>
      </div>
    </main>
  )
}
