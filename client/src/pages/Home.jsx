import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import useProducts from '../hooks/useProducts';
import useCart from '../hooks/useCart';
import ProductCard from '../components/products/ProductCard';

export default function Home(){
 const {products,loading}=useProducts({limit:8});
 const {dispatch}=useCart();
 const add=(p)=>dispatch({type:'ADD_ITEM',item:{product:p._id,name:p.name,image:p.image,price:p.price,discountPrice:p.discountPrice,stock:p.stock,quantity:1}});
 const categories=[
  ['Men','https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=900&q=88'],
  ['Women','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=88']
 ];
 return <main>
  <section className="container-page pt-5"><div className="relative min-h-[560px] grid md:grid-cols-2 bg-[#ded8c9] overflow-hidden"><div className="flex flex-col justify-center px-8 md:px-16 py-16 z-10"><p className="eyebrow mb-5">The Autumn Edit</p><h1 className="text-5xl md:text-7xl leading-[.95] font-medium m-0">Objects for<br/>modern living.</h1><p className="mt-6 max-w-md text-[#66665f]">Quietly expressive essentials, selected for their form, function and enduring appeal.</p><Link to="/products" className="btn w-fit mt-8">Shop the edit <ArrowRight size={17}/></Link></div><img src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=88" alt="VELORA fashion collection" className="absolute md:relative right-0 bottom-0 h-full w-full md:w-[58%] object-cover object-center opacity-80 md:opacity-100"/></div></section>
  <section className="container-page py-20"><div className="flex items-end justify-between mb-8"><div><p className="eyebrow text-[#88867d]">Discover</p><h2 className="text-3xl mt-2">Shop the collection</h2></div></div><div className="grid md:grid-cols-2 gap-5">{categories.map(([name,image])=><Link key={name} to={`/products?category=${name}`} className="relative h-[520px] overflow-hidden group no-underline"><img src={image} alt={name} className="w-full h-full object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-x-0 bottom-0 p-7 bg-gradient-to-t from-black/60 text-white"><span className="text-2xl">{name}</span></div></Link>)}</div></section>
  <section className="container-page py-10"><div className="flex items-end justify-between mb-8"><div><p className="eyebrow text-[#88867d]">Curated for you</p><h2 className="text-3xl mt-2">Featured pieces</h2></div><Link to="/products" className="text-sm text-[#272724]">View all</Link></div>{loading?<div className="grid grid-cols-2 md:grid-cols-4 gap-5">{[1,2,3,4].map(i=><div key={i} className="aspect-[4/5] skeleton"/>)}</div>:products.length?<div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">{products.slice(0,8).map(p=><ProductCard key={p._id} product={p} onAdd={add}/>)}</div>:<div className="border border-[#ded9cd] py-16 text-center"><p className="eyebrow text-[#77766e]">New collection</p><h2 className="text-3xl mt-3">Collection coming soon</h2><p className="mt-3 text-[#77766e]">Products added by the VELORA team will appear here.</p></div>}</section>
  <section className="container-page my-20 bg-[#272724] text-white grid md:grid-cols-2"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85" alt="VELORA editorial" className="h-96 w-full object-cover"/><div className="p-10 md:p-16 flex flex-col justify-center"><p className="eyebrow text-[#bdb9aa]">Our philosophy</p><h2 className="text-4xl mt-4 mb-5 text-white">Considered design.</h2><p className="text-[#d4d1c5] leading-7">We believe in thoughtful design: fewer things, chosen carefully, made to become part of your everyday.</p></div></section>
  <section className="container-page border-y border-[#ddd8ca] py-14 text-center"><p className="eyebrow">The VELORA journal</p><h2 className="text-3xl mt-3">Notes on living well.</h2><form className="mt-7 flex max-w-md mx-auto" onSubmit={event => event.preventDefault()}><input aria-label="Email address" type="email" placeholder="Email address" className="w-full h-12 border border-[#d0caba] bg-transparent px-4 outline-none"/><button className="btn min-w-32">Subscribe</button></form></section>
 </main>
}
