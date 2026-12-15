import { useActionState, useId, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import useCart from '../hooks/useCart'
import useAuth from '../hooks/useAuth'
import { orderService } from '../services/services'

export default function Checkout() {
  const id = useId()
  const navigate = useNavigate()
  const { items, subtotal, total, dispatch } = useCart()
  const { user } = useAuth()
  const [form, setForm] = useState({ fullName: user?.name || '', phone: '', email: user?.email || '', address: '', city: '', state: '', pinCode: '' })

  async function submit(previous, formData) {
    const values = Object.fromEntries(formData.entries())
    try {
      const response = await orderService.create({
        items: items.map((item) => ({ product: item.product, quantity: item.quantity })),
        shippingAddress: values
      })
      dispatch({ type: 'CLEAR_CART' })
      toast.success('Order placed successfully. Your order is confirmed.')
      navigate(`/order-success/${response.data.order._id}`)
      return response.data.order
    } catch (requestError) {
      const message = requestError.response?.data?.message || 'We could not place your order. Please try again.'
      toast.error(message)
      return previous
    }
  }

  const [state, action, pending] = useActionState(submit, null)
  if (!items.length) return <Navigate to="/cart" replace />

  const fields = [
    ['fullName', 'Full name', 'text'],
    ['phone', 'Phone number', 'tel'],
    ['email', 'Email', 'email'],
    ['address', 'Delivery address', 'text'],
    ['city', 'City', 'text'],
    ['state', 'State', 'text'],
    ['pinCode', 'PIN code', 'text']
  ]

  return (
    <main className="container-page py-12">
      <h1 className="text-4xl mb-10">Checkout</h1>
      <div className="grid md:grid-cols-[1fr_340px] gap-10">
        <form id="checkout-form" action={action} className="grid sm:grid-cols-2 gap-4">
          {fields.map(([key, label, type]) => (
            <label key={key} className={key === 'address' ? 'sm:col-span-2' : ''}>
              <span className="block text-sm mb-2">{label}</span>
              {key === 'address' ? (
                <textarea name={key} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required minLength={5} className="w-full h-24 border border-[#d3cec1] bg-white px-4 py-3 outline-none focus:border-[#272724]" />
              ) : (
                <input id={`${id}-${key}`} name={key} type={type} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required className="w-full h-12 border border-[#d3cec1] bg-white px-4 outline-none focus:border-[#272724]" />
              )}
            </label>
          ))}
        </form>

        <aside className="h-fit border border-[#ddd8ca] bg-white p-6">
          <h2 className="text-xl mb-5">Order summary</h2>
          {items.map((item) => (
            <div key={item.product} className="flex justify-between gap-4 text-sm py-2">
              <span>{item.name} × {item.quantity}</span>
              <span>₹{((item.discountPrice > 0 ? item.discountPrice : item.price) * item.quantity).toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div className="border-t mt-4 pt-4 space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><b>₹{subtotal.toLocaleString('en-IN')}</b></div>
            <div className="flex justify-between"><span>Shipping</span><b>{subtotal >= 999 ? 'Free' : '₹99'}</b></div>
            <div className="flex justify-between text-lg pt-2"><b>Total</b><b>₹{total.toLocaleString('en-IN')}</b></div>
          </div>
          <p className="mt-5 text-sm border border-[#ddd8ca] p-3">Payment: Cash on Delivery</p>
          <button form="checkout-form" type="submit" disabled={pending} className="btn w-full mt-4">
            {pending ? 'Placing order…' : 'Place order'}
          </button>
        </aside>
      </div>
    </main>
  )
}
