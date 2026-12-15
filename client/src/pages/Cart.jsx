import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import useCart from '../hooks/useCart'

export default function Cart() {
  const { items, dispatch, subtotal, total } = useCart()

  if (!items.length) {
    return <main className="container-page min-h-[560px] grid place-items-center text-center"><div><div className="size-16 mx-auto rounded-full border border-[#d6d0c1] grid place-items-center"><ShoppingBag size={24}/></div><p className="eyebrow mt-6">Shopping bag</p><h1 className="text-4xl mt-3">Your bag is empty</h1><p className="mt-3 text-[#77766e]">Discover pieces selected for everyday living.</p><Link to="/products" className="btn mt-7">Continue shopping</Link></div></main>
  }

  const remove = (item) => { dispatch({ type: 'REMOVE_ITEM', product: item.product }); toast.success(`${item.name} removed from your bag.`) }

  return <main className="container-page py-12"><div className="mb-9"><p className="eyebrow text-[#77766e]">Your selection</p><h1 className="text-4xl mt-2">Shopping bag</h1></div><div className="grid md:grid-cols-[1fr_340px] gap-10"><div>{items.map((item)=><div key={item.product} className="grid grid-cols-[112px_1fr_auto] gap-5 border-b border-[#ddd8ca] py-5 first:pt-0"><img src={item.image} alt={item.name} className="w-[112px] h-[138px] object-cover bg-[#ebe7dc]"/><div><p className="font-medium text-lg">{item.name}</p><p className="mt-2 font-medium">₹{((item.discountPrice>0?item.discountPrice:item.price)*item.quantity).toLocaleString('en-IN')}</p><div className="mt-5 h-10 inline-flex border border-[#d0caba] bg-[#fbfaf7]"><button onClick={()=>dispatch({type:'DECREMENT_QUANTITY',product:item.product})} className="w-10 border-0 bg-transparent grid place-items-center" aria-label="Decrease quantity"><Minus size={13}/></button><span className="w-9 grid place-items-center text-sm">{item.quantity}</span><button onClick={()=>dispatch({type:'INCREMENT_QUANTITY',product:item.product})} disabled={item.quantity>=item.stock} className="w-10 border-0 bg-transparent grid place-items-center" aria-label="Increase quantity"><Plus size={13}/></button></div></div><button onClick={()=>remove(item)} className="border-0 bg-transparent self-start p-1 text-[#77766e]" aria-label="Remove"><Trash2 size={17}/></button></div>)}</div><aside className="h-fit border border-[#ddd8ca] bg-[#fbfaf7] p-6 card-shadow"><h2 className="text-xl mb-6">Order summary</h2><div className="flex justify-between py-2 text-sm"><span>Subtotal</span><b>₹{subtotal.toLocaleString('en-IN')}</b></div><div className="flex justify-between py-2 text-sm"><span>Shipping</span><b>{subtotal>=999?'Complimentary':'₹99'}</b></div><div className="flex justify-between border-t border-[#ddd8ca] mt-3 pt-5 text-lg"><b>Total</b><b>₹{total.toLocaleString('en-IN')}</b></div><Link to="/checkout" className="btn w-full mt-6">Proceed to checkout</Link></aside></div></main>
}
