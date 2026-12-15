import express from 'express';
import Product from '../models/Product.js';
import { protect,adminOnly } from '../middleware/auth.js';
import AppError from '../utils/AppError.js';
const router=express.Router();

router.get('/',async(req,res,next)=>{try{const page=Math.max(1,Number(req.query.page)||1);const limit=Math.min(24,Math.max(1,Number(req.query.limit)||12));const filter={};if(req.query.category)filter.category=req.query.category;if(req.query.search)filter.$text={$search:req.query.search};let sort={createdAt:-1};if(req.query.sort==='priceAsc')sort={price:1};if(req.query.sort==='priceDesc')sort={price:-1};if(req.query.sort==='newest')sort={createdAt:-1};const [products,total]=await Promise.all([Product.find(filter).sort(sort).skip((page-1)*limit).limit(limit),Product.countDocuments(filter)]);res.json({products,page,pages:Math.ceil(total/limit),total});}catch(e){next(e)}});
router.get('/:id',async(req,res,next)=>{try{const product=await Product.findById(req.params.id);if(!product)throw new AppError('Product not found',404);res.json({product});}catch(e){next(e)}});
router.post('/',protect,adminOnly,async(req,res,next)=>{try{const product=await Product.create(req.body);res.status(201).json({product});}catch(e){next(e)}});
router.patch('/:id',protect,adminOnly,async(req,res,next)=>{try{const product=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!product)throw new AppError('Product not found',404);res.json({product});}catch(e){next(e)}});
router.delete('/:id',protect,adminOnly,async(req,res,next)=>{try{const product=await Product.findByIdAndDelete(req.params.id);if(!product)throw new AppError('Product not found',404);res.json({message:'Product deleted'});}catch(e){next(e)}});
export default router;
