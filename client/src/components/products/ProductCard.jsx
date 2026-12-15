import {memo} from 'react';
import {Link} from 'react-router-dom';
import {ShoppingBag} from 'lucide-react';

function ProductCard({product,onAdd}){
 const price=product.discountPrice>0?product.discountPrice:product.price;
 return <div className="group"><Link to={`/products/${product._id}`} className="block overflow-hidden bg-[#ebe7dc] aspect-[4/5]"><img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]"/></Link><div className="pt-4"><p className="text-xs text-[#858278] mb-1">{product.category}</p><Link to={`/products/${product._id}`} className="text-[#272724] no-underline font-medium">{product.name}</Link><div className="flex items-center justify-between mt-2"><p><span>₹{price.toLocaleString('en-IN')}</span>{product.discountPrice>0&&<del className="ml-2 text-xs text-[#999]">₹{product.price.toLocaleString('en-IN')}</del>}</p><button onClick={()=>onAdd(product)} disabled={product.stock<1} className="size-9 grid place-items-center rounded-full border border-[#d8d4c8] bg-transparent" aria-label={`Add ${product.name}`}><ShoppingBag size={16}/></button></div></div></div>
}
export default memo(ProductCard);
