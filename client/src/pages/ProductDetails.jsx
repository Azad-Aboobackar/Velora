import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import api from '../services/api'
import useCart from '../hooks/useCart'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedImage, setSelectedImage] = useState(0)
  const { dispatch } = useCart()

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    api.get(`/products/${id}`, { signal: controller.signal })
      .then((response) => {
        setProduct(response.data.product)
        setQuantity(1)
        setSelectedImage(0)
      })
      .catch((requestError) => {
        if (requestError.code !== 'ERR_CANCELED') {
          setError(requestError.response?.data?.message || 'Could not load this product.')
        }
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [id])

  if (loading) {
    return <main className="container-page py-12"><div className="grid md:grid-cols-2 gap-10"><div className="aspect-[4/5] skeleton"/><div className="skeleton h-96"/></div></main>
  }

  if (error) {
    return <main className="container-page py-24 text-center"><h1 className="text-3xl">Unable to display this product</h1><p className="mt-3 text-[#77766e]">{error}</p><Link to="/products" className="btn btn-outline mt-6">Return to collection</Link></main>
  }

  if (!product) {
    return <main className="container-page py-24 text-center"><h1 className="text-3xl">Product not found</h1><Link to="/products" className="btn mt-6">Browse products</Link></main>
  }

  const price = product.discountPrice > 0 ? product.discountPrice : product.price
  const add = () => {
    if (product.stock < 1) {
      toast.error('This product is currently out of stock.')
      return
    }
    dispatch({ type: 'ADD_ITEM', item: { product: product._id, name: product.name, image: product.image, price: product.price, discountPrice: product.discountPrice, stock: product.stock, quantity } })
    toast.success(`${product.name} added to your bag.`)
  }

  const gallery = product.images?.length ? product.images : [product.image]

  return (
    <main className="container-page py-12">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16">
        <div className="bg-[#ebe7dc]">
          <div className="grid grid-cols-[74px_1fr] gap-3 bg-[#ebe7dc]">
            <div className="flex flex-col gap-3 p-3">
              {gallery.map((image,index)=>
                <button key={`${image}-${index}`} onClick={()=>setSelectedImage(index)} className={`border ${selectedImage===index?'border-[#1d1d1a]':'border-transparent'} bg-[#ebe7dc] p-0`} aria-label={`View image ${index+1}`}>
                  <img src={image} alt="" className="w-[62px] h-[74px] object-cover"/>
                </button>
              )}
            </div>
            <img src={gallery[selectedImage] || gallery[0]} alt={product.name} className="w-full aspect-[4/5] object-cover" />
          </div>
        </div>
        <div className="md:py-8">
          <p className="eyebrow text-[#88867d]">{product.category}</p>
          <h1 className="text-4xl mt-3">{product.name}</h1>
          <p className="text-xl mt-5">₹{price.toLocaleString('en-IN')} {product.discountPrice > 0 && <del className="text-sm text-[#999]">₹{product.price.toLocaleString('en-IN')}</del>}</p>
          <p className="mt-6 text-[#66665f] leading-7">{product.description}</p>
          <p className="text-sm mt-5">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          <div className="flex gap-3 mt-8">
            <div className="h-12 flex items-center border border-[#ccc7ba]">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="size-12 border-0 bg-transparent grid place-items-center" aria-label="Decrease quantity"><Minus size={15} /></button>
              <span className="w-10 text-center">{quantity}</span>
              <button disabled={quantity >= product.stock} onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} className="size-12 border-0 bg-transparent grid place-items-center" aria-label="Increase quantity"><Plus size={15} /></button>
            </div>
            <button onClick={add} disabled={product.stock < 1} className="btn flex-1">Add to bag</button>
          </div>
        </div>
      </div>
    </main>
  )
}
