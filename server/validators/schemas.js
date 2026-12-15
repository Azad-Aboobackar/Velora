import { z } from 'zod';
export const registerSchema=z.object({name:z.string().min(2).max(60),email:z.email(),password:z.string().min(6).max(72),confirmPassword:z.string()}).refine(d=>d.password===d.confirmPassword,{message:'Passwords do not match',path:['confirmPassword']});
export const loginSchema=z.object({email:z.email(),password:z.string().min(1)});
export const checkoutSchema=z.object({items:z.array(z.object({product:z.string(),quantity:z.number().int().positive()})).min(1),shippingAddress:z.object({fullName:z.string().min(2),phone:z.string().min(7),email:z.email(),address:z.string().min(5),city:z.string().min(2),state:z.string().min(2),pinCode:z.string().min(4)})});
