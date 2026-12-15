import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';

export const protect = async (req,res,next) => {
  try {
    const token=req.cookies?.velora_token;
    if (!token) throw new AppError('Please log in',401);
    const decoded=jwt.verify(token, process.env.JWT_SECRET || 'development-only-secret');
    const user=await User.findById(decoded.id);
    if (!user) throw new AppError('User no longer exists',401);
    req.user=user; next();
  } catch (error) { next(error); }
};

export const adminOnly=(req,res,next)=>{
  if (req.user?.role !== 'admin') return next(new AppError('Administrator access required',403));
  next();
};
