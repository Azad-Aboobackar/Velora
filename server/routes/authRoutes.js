import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import User from '../models/User.js';
import { registerSchema,loginSchema } from '../validators/schemas.js';
import { protect } from '../middleware/auth.js';
import AppError from '../utils/AppError.js';

const router=express.Router();
const authLimiter=rateLimit({windowMs:15*60*1000,max:50,standardHeaders:true,legacyHeaders:false});
const cookie=()=>({httpOnly:true,sameSite:process.env.NODE_ENV==='production'?'none':'lax',secure:process.env.NODE_ENV==='production',maxAge:7*24*60*60*1000,path:'/'});
const clearCookie=()=>({httpOnly:true,sameSite:process.env.NODE_ENV==='production'?'none':'lax',secure:process.env.NODE_ENV==='production',path:'/'});
const sign=(id)=>jwt.sign({id},process.env.JWT_SECRET||'development-only-secret',{expiresIn:'7d'});

router.post('/register',authLimiter,async(req,res,next)=>{try{const d=registerSchema.parse(req.body);const exists=await User.findOne({email:d.email});if(exists)throw new AppError('Email already registered',400);const user=await User.create({name:d.name,email:d.email,password:d.password});res.cookie('velora_token',sign(user._id),cookie(req));res.status(201).json({user:{id:user._id,name:user.name,email:user.email,role:user.role}});}catch(e){next(e)}});
router.post('/login',authLimiter,async(req,res,next)=>{try{const d=loginSchema.parse(req.body);const user=await User.findOne({email:d.email}).select('+password');if(!user||!(await user.comparePassword(d.password)))throw new AppError('Invalid email or password',401);res.cookie('velora_token',sign(user._id),cookie(req));res.json({user:{id:user._id,name:user.name,email:user.email,role:user.role}});}catch(e){next(e)}});
router.post('/logout',(req,res)=>{res.clearCookie('velora_token',clearCookie(req));res.json({message:'Logged out'})});
router.get('/me',protect,(req,res)=>res.json({user:{id:req.user._id,name:req.user.name,email:req.user.email,role:req.user.role}}));
export default router;
