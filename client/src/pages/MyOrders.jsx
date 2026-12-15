import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PackageCheck, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { orderService } from '../services/services'

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    orderService.myOrders()
      .then((response) => active && setOrders(response.data.orders))
      .catch((requestError) => active && setError(requestError.response?.data?.message || 'Could not load your orders.'))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [])

  const loadOrders = () => {
    setLoading(true)
    setError('')
    orderService.myOrders()
      .then((response) => setOrders(response.data.orders))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Could not load your orders.'))
      .finally(() => setLoading(false))
  }

  const cancelOrder = async (order) => {
    if (!window.confirm('Cancel this order?')) return
    try {
      await orderService.cancel(order._id)
      toast.success('Your order has been cancelled.')
      loadOrders()
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || 'Could not cancel this order.')
    }
  }

  if (loading) {
    return <main className="container-page py-16"><h1 className="text-4xl mb-8">My orders</h1><div className="space-y-5">{[1,2].map((item)=><div key={item} className="h-44 skeleton"/>)}</div></main>
  }

  if (error) {
    return <main className="container-page py-24 text-center"><h1 className="text-4xl">Unable to load orders</h1><p className="mt-3 text-[#77766e]">{error}</p><button onClick={() => window.location.reload()} className="btn mt-7">Try again</button></main>
  }

  if (!orders.length) {
    return (
      <main className="container-page min-h-[560px] grid place-items-center text-center">
        <div>
          <div className="size-16 mx-auto rounded-full border border-[#d6d0c1] grid place-items-center"><ShoppingBag size={24} /></div>
          <p className="eyebrow mt-6">Your VELORA collection</p>
          <h1 className="text-4xl mt-3">No orders yet</h1>
          <p className="mt-3 text-[#77766e] max-w-md">When you place an order, its status and delivery details will appear here.</p>
          <Link to="/products" className="btn mt-7">Explore the collection</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container-page py-12">
      <div className="flex items-end justify-between mb-9">
        <div><p className="eyebrow text-[#77766e]">Account</p><h1 className="text-4xl mt-2">My orders</h1></div>
        <p className="text-sm text-[#77766e]">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</p>
      </div>
      <div className="space-y-5">
        {orders.map((order) => (
          <article key={order._id} className="border border-[#ddd8ca] bg-[#fbfaf7] p-5 md:p-7 card-shadow">
            <div className="flex flex-wrap justify-between gap-4 pb-5 border-b border-[#eeeade]">
              <div>
                <p className="text-xs tracking-[.12em] uppercase text-[#77766e]">Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className="mt-2 text-sm">Placed {new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-lg font-semibold">₹{order.total.toLocaleString('en-IN')}</p>
                <span className="h-fit border border-[#d5cfc0] px-3 py-1.5 text-xs rounded-full bg-white">{order.orderStatus}</span>
              </div>
            </div>
            <div className="pt-5 grid md:grid-cols-[1fr_260px] gap-6">
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.product} className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="size-16 object-cover bg-[#ebe7dc]" />
                    <div><p className="text-sm font-medium">{item.name}</p><p className="text-xs text-[#77766e] mt-1">Quantity {item.quantity} · ₹{item.price.toLocaleString('en-IN')}</p></div>
                  </div>
                ))}
              </div>
              <div className="border-l-0 md:border-l border-[#eeeade] md:pl-6">
                <div className="flex items-center gap-2 text-sm font-medium"><PackageCheck size={16}/>Cash on Delivery</div>
                {order.shippingAddress && <p className="text-xs text-[#77766e] leading-5 mt-3">{order.shippingAddress.address}<br/>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pinCode}</p>}
              </div>
            </div>
            {['Pending','Confirmed'].includes(order.orderStatus) && (
              <button onClick={()=>cancelOrder(order)} className="btn btn-outline mt-4 min-h-10 px-4 text-xs">Cancel order</button>
            )}
          </article>
        ))}
      </div>
    </main>
  )
}
