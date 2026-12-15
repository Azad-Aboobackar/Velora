import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import {connectDB} from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import {notFound,errorHandler} from './middleware/error.js';

const app=express();
app.use(helmet({crossOriginResourcePolicy:false}));
const allowedOrigins=(process.env.CLIENT_URL||'http://localhost:5173').split(',').map((origin)=>origin.trim()).filter(Boolean);
app.use(cors({
  origin(origin,callback){
    if(!origin||allowedOrigins.includes(origin))return callback(null,true);
    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials:true
}));
app.use(express.json({limit:'1mb'}));
app.use(cookieParser());
app.use('/api/auth',authRoutes);
app.use('/api/products',productRoutes);
app.use('/api/orders',orderRoutes);
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use(notFound);
app.use(errorHandler);

if(process.env.NODE_ENV!=='test'){
  if(process.env.NODE_ENV==='production'&&!process.env.JWT_SECRET){
    console.error('JWT_SECRET is required when NODE_ENV=production');
    process.exit(1);
  }
  const port=Number(process.env.PORT)||5001;
  connectDB().then(()=>{
    app.listen(port,'0.0.0.0',()=>{
      console.log(`VELORA API running on 0.0.0.0:${port}`);
    });
  }).catch(console.error);
}
export default app;
