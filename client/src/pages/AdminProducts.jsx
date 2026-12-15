import { useEffect, useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { productService } from '../services/services'
import AdminShell from '../components/admin/AdminShell'

const empty = { name:'', description:'', price:'', discountPrice:'', category:'Men', image1:'', image2:'', image3:'', image4:'', stock:'', featured:false }

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    productService.getAll({ limit:100 })
      .then((response)=>setProducts(response.data.products))
      .catch((error)=>toast.error(error.response?.data?.message || 'Could not load products.'))
      .finally(()=>setLoading(false))
  }

  useEffect(load, [])

  const save = async (event) => {
    event.preventDefault()
    const gallery = [form.image1, form.image2, form.image3, form.image4].filter((url)=>url && url.trim())
    const data = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      discountPrice: Number(form.discountPrice || 0),
      category: form.category,
      image: gallery[0] || '',
      images: gallery,
      stock: Number(form.stock),
      featured: Boolean(form.featured)
    }
    try {
      if (editing) await productService.update(editing, data)
      else await productService.create(data)
      toast.success(editing ? 'Product updated successfully.' : 'Product created successfully.')
      setOpen(false); setEditing(null); setForm(empty); load()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not save the product.')
    }
  }

  const edit = (product) => {
    const gallery = product.images?.length ? product.images : [product.image]
    setEditing(product._id)
    setForm({ name:product.name, description:product.description, price:product.price, discountPrice:product.discountPrice||'', category:product.category, image1:gallery[0]||'', image2:gallery[1]||'', image3:gallery[2]||'', image4:gallery[3]||'', stock:product.stock, featured:product.featured })
    setOpen(true)
  }

  const remove = async (product) => {
    if (!window.confirm(`Delete ${product.name}?`)) return
    try {
      await productService.remove(product._id)
      toast.success(`${product.name} deleted.`)
      load()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete the product.')
    }
  }

  const fields = [['name','Name'],['description','Description'],['price','Price'],['discountPrice','Discount price'],['category','Category'],['image1','Primary image URL'],['image2','Image 2 URL'],['image3','Image 3 URL'],['image4','Image 4 URL'],['stock','Stock']]

  return (
    <AdminShell eyebrow="Inventory" title="Products">
      <div className="flex justify-end mb-5">
        <button onClick={()=>{setEditing(null);setForm(empty);setOpen(true)}} className="btn"><Plus size={17}/>Add product</button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[#1d1d1a]/35 backdrop-blur-sm grid place-items-center p-4" onMouseDown={(event)=>event.target===event.currentTarget&&setOpen(false)}>
          <form onSubmit={save} className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#fbfaf7] border border-[#d6d0c1] shadow-[0_24px_70px_rgba(29,29,26,.22)] p-6">
            <div className="flex items-center justify-between mb-6"><div><p className="eyebrow text-[#77766e]">Inventory</p><h2 className="text-3xl mt-2">{editing?'Edit product':'New product'}</h2></div><button type="button" onClick={()=>setOpen(false)} className="border-0 bg-transparent p-2"><X size={20}/></button></div>
            <div className="grid md:grid-cols-2 gap-4">
              {fields.map(([key,label])=>(
                <label key={key} className={key==='description'?'md:col-span-2':''}><span className="block text-xs mb-2">{label}</span>
                  {key === 'category' ? (
                    <select value={form.category} onChange={(event)=>setForm({...form,category:event.target.value})} className="w-full h-11 border border-[#d3cec1] bg-white px-3">
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                    </select>
                  ) : key === 'description' ? (
                    <textarea required value={form[key]} onChange={(event)=>setForm({...form,[key]:event.target.value})} className="w-full h-24 border border-[#d3cec1] bg-white px-3 py-3"/> 
                  ) : (
                    <input required={key!=='discountPrice'} value={form[key]} onChange={(event)=>setForm({...form,[key]:event.target.value})} type={['price','discountPrice','stock'].includes(key)?'number':'text'} className="w-full h-11 border border-[#d3cec1] bg-white px-3"/>
                  )}
                </label>
              ))}
              <label className="flex items-center gap-2 md:col-span-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(event)=>setForm({...form,featured:event.target.checked})}/>Feature this product</label>
            </div>
            <div className="flex gap-3 mt-6"><button className="btn">{editing?'Save changes':'Create product'}</button><button type="button" onClick={()=>setOpen(false)} className="btn btn-outline">Cancel</button></div>
          </form>
        </div>
      )}

      {loading ? <div className="h-72 skeleton"/> : (
        <div className="overflow-x-auto border border-[#ddd8ca] bg-white">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead><tr className="border-b border-[#ddd8ca] bg-[#f7f5ef]"><th className="p-4 text-xs uppercase tracking-[.12em]">Product</th><th className="text-xs uppercase tracking-[.12em]">Category</th><th className="text-xs uppercase tracking-[.12em]">Price</th><th className="text-xs uppercase tracking-[.12em]">Stock</th><th className="text-xs uppercase tracking-[.12em]"></th></tr></thead>
            <tbody>{products.map((product)=><tr key={product._id} className="border-b border-[#eeeade] last:border-0"><td className="p-4"><div className="flex items-center gap-3"><img src={product.image1} alt="" className="size-14 object-cover bg-[#ebe7dc]"/><div><p className="text-sm font-medium">{product.name}</p>{product.featured&&<p className="text-[10px] uppercase tracking-[.12em] text-[#77766e] mt-1">Featured</p>}</div></div></td><td className="text-sm text-[#77766e]">{product.category}</td><td className="text-sm">₹{(product.discountPrice>0?product.discountPrice:product.price).toLocaleString('en-IN')}</td><td><span className={`text-xs px-2 py-1 border ${product.stock<5?'border-red-200 text-red-700 bg-red-50':'border-[#ddd8ca] text-[#77766e]'}`}>{product.stock} units</span></td><td className="pr-4 text-right"><button onClick={()=>edit(product)} className="border-0 bg-transparent p-2" aria-label="Edit"><Pencil size={16}/></button><button onClick={()=>remove(product)} className="border-0 bg-transparent p-2 text-[#8d5147]" aria-label="Delete"><Trash2 size={16}/></button></td></tr>)}</tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}
