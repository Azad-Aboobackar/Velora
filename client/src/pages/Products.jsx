import { useRef, useState, useDeferredValue, useTransition } from 'react'
import { useSearchParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import useDebounce from '../hooks/useDebounce'
import useCart from '../hooks/useCart'
import ProductCard from '../components/products/ProductCard'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') || '')
  const [isPending, startTransition] = useTransition()
  const deferred = useDeferredValue(search)
  const debounced = useDebounce(deferred, 300)
  const inputRef = useRef(null)
  const page = Number(params.get('page') || 1)
  const category = params.get('category') || ''
  const sort = params.get('sort') || 'newest'
  const isCategoryPage = category === 'Men' || category === 'Women'
  const { products, total, pages, loading, error } = useProducts({ page, limit: 12, search: debounced, category, sort })
  const { dispatch } = useCart()

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    next.delete('page')
    startTransition(() => setParams(next))
  }

  const add = (product) => dispatch({ type:'ADD_ITEM', item:{ product:product._id, name:product.name, image:product.image, price:product.price, discountPrice:product.discountPrice, stock:product.stock, quantity:1 } })

  return (
    <main className="container-page py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="eyebrow">Collection</p>
          <h1 className="text-4xl mt-2 mb-0">{isCategoryPage ? category : 'All pieces'}</h1>
          <p className="text-sm text-[#77766e] mt-2">{total} products</p>
        </div>
        <button onClick={()=>inputRef.current?.focus()} className="text-sm underline md:hidden">Search catalogue</button>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <input ref={inputRef} value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search products" className="h-11 border border-[#d8d4c8] bg-white px-4 md:w-72 outline-none" />
        {!isCategoryPage && (
          <select value={category} onChange={(event)=>update('category',event.target.value)} className="h-11 border border-[#d8d4c8] bg-white px-3">
            <option value="">All products</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
          </select>
        )}
        <select value={sort} onChange={(event)=>update('sort',event.target.value)} className="h-11 border border-[#d8d4c8] bg-white px-3">
          <option value="newest">Newest first</option>
          <option value="priceAsc">Price: Low to high</option>
          <option value="priceDesc">Price: High to low</option>
        </select>
      </div>

      {error && <p className="bg-red-50 text-red-700 p-4">{error}</p>}
      <div className={isPending ? 'opacity-60' : ''}>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">{[1,2,3,4,5,6,7,8].map((item)=><div key={item} className="aspect-[4/5] skeleton"/> )}</div>
        ) : products.length ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">{products.map((product)=><ProductCard key={product._id} product={product} onAdd={add}/>)}</div>
        ) : (
          <div className="py-24 text-center">
            <p className="eyebrow text-[#77766e]">Collection</p>
            <h2 className="text-3xl mt-3">No products available</h2>
            <p className="mt-3 text-[#77766e]">The collection is being prepared. Please check back soon.</p>
          </div>
        )}
      </div>

      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-12">
          {Array.from({length:pages},(_,index)=><button key={index} onClick={()=>update('page',String(index+1))} className={`size-10 border ${page===index+1?'bg-[#272724] text-white':'bg-transparent'}`}>{index+1}</button>)}
        </div>
      )}
    </main>
  )
}
