import { useEffect, useState } from 'react'
import { Check, Clock3, PackageCheck, Truck } from 'lucide-react'
import { toast } from 'sonner'
import { orderService } from '../services/services'
import AdminShell from '../components/admin/AdminShell'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    orderService.adminOrders()
      .then((response) => setOrders(response.data.orders))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Could not load orders.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const update = async (order, status) => {
    try {
      await orderService.updateStatus(order._id, status)
      toast.success(`Order marked ${status.toLowerCase()}.`)
      load()
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || 'Could not update order status.')
    }
  }

  return (
    <AdminShell eyebrow="Fulfilment" title="Orders">
      {error && <p className="border border-red-200 bg-red-50 text-red-700 px-4 py-3 mb-5">{error}</p>}
      {loading ? (
        <div className="space-y-4">{[1,2,3].map((item)=><div key={item} className="h-40 skeleton"/>)}</div>
      ) : orders.length === 0 ? (
        <div className="min-h-80 grid place-items-center text-center"><div><PackageCheck size={28} className="mx-auto text-[#77766e]"/><p className="eyebrow mt-5">Fulfilment</p><h2 className="text-3xl mt-2">No orders to fulfil</h2></div></div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order._id} className="border border-[#ddd8ca] bg-white p-5">
              <div className="flex flex-wrap justify-between gap-4 pb-4 border-b border-[#eeeade]">
                <div><p className="text-xs tracking-[.12em] text-[#77766e]">ORDER #{order._id.slice(-8).toUpperCase()}</p><p className="mt-2 font-medium">{order.user?.name || 'Customer'} · {order.user?.email}</p></div>
                <select
                  value={order.orderStatus}
                  disabled={['Delivered','Cancelled'].includes(order.orderStatus)}
                  onChange={(event)=>update(order,event.target.value)}
                  className="h-10 min-w-36 border border-[#d6d0c1] bg-[#fbfaf7] px-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="Pending" disabled={order.orderStatus !== 'Pending'}>Pending</option>
                  <option value="Confirmed" disabled={!['Pending'].includes(order.orderStatus)}>Confirmed</option>
                  <option value="Shipped" disabled={!['Confirmed'].includes(order.orderStatus)}>Shipped</option>
                  <option value="Delivered" disabled={!['Shipped'].includes(order.orderStatus)}>Delivered</option>
                  <option value="Cancelled" disabled={!['Pending','Confirmed'].includes(order.orderStatus)}>Cancelled</option>
                </select>
              </div>
              <div className="grid md:grid-cols-[1fr_180px] gap-5 pt-4">
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">{order.items.map((item)=><span key={item.product}>{item.name} × {item.quantity}</span>)}</div>
                <div className="md:text-right"><p className="text-xs text-[#77766e]">Order total</p><p className="text-lg font-semibold mt-1">₹{order.total.toLocaleString('en-IN')}</p></div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-[#77766e]"><Clock3 size={13}/>{new Date(order.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}<span>•</span>{order.paymentMethod}</div>
            </article>
          ))}
        </div>
      )}
    </AdminShell>
  )
}
