import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, IndianRupee, Package, ShoppingCart, Users } from 'lucide-react'
import { orderService } from '../services/services'
import AdminShell from '../components/admin/AdminShell'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    orderService.dashboard()
      .then((response) => setStats(response.data.stats))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Could not load dashboard statistics.'))
  }, [])

  const cards = stats ? [
    { label: 'Products', value: stats.products, icon: Package },
    { label: 'Orders', value: stats.orders, icon: ShoppingCart },
    { label: 'Customers', value: stats.customers, icon: Users },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, icon: IndianRupee }
  ] : []

  return (
    <AdminShell eyebrow="Administration" title="Business overview">
      {error && <p className="border border-red-200 bg-red-50 text-red-700 px-4 py-3 mb-5">{error}</p>}
      {!stats && !error ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[1,2,3,4].map((item)=><div key={item} className="h-36 skeleton"/>)}</div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map(({ label, value, icon: Icon }) => (
              <div key={label} className="border border-[#ddd8ca] bg-white p-5 min-h-36">
                <div className="size-9 rounded-full bg-[#f1eee5] grid place-items-center"><Icon size={17}/></div>
                <p className="text-xs text-[#77766e] mt-5 uppercase tracking-[.12em]">{label}</p>
                <p className="text-2xl font-semibold mt-1">{value}</p>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <Link to="/admin/products" className="group border border-[#ddd8ca] bg-[#f7f5ef] p-6 no-underline text-[#1d1d1a] hover:bg-[#eeeade] transition">
              <p className="eyebrow text-[#77766e]">Inventory</p><div className="flex items-center justify-between mt-3"><h2 className="text-2xl">Manage products</h2><ArrowUpRight size={20}/></div>
            </Link>
            <Link to="/admin/orders" className="group border border-[#ddd8ca] bg-[#f7f5ef] p-6 no-underline text-[#1d1d1a] hover:bg-[#eeeade] transition">
              <p className="eyebrow text-[#77766e]">Fulfilment</p><div className="flex items-center justify-between mt-3"><h2 className="text-2xl">Review orders</h2><ArrowUpRight size={20}/></div>
            </Link>
          </div>
        </>
      )}
    </AdminShell>
  )
}
