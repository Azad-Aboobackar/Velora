import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true},
  name:{type:String,required:true},
  image:{type:String},
  price:{type:Number,required:true},
  quantity:{type:Number,required:true,min:1}
}, {_id:false});

const orderSchema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  items:{type:[orderItemSchema],required:true},
  shippingAddress:{fullName:String,phone:String,email:String,address:String,city:String,state:String,pinCode:String},
  subtotal:Number,
  shippingCharge:{type:Number,default:0},
  total:Number,
  paymentMethod:{type:String,enum:['COD'],default:'COD'},
  orderStatus:{type:String,enum:['Pending','Confirmed','Shipped','Delivered','Cancelled'],default:'Pending',index:true}
}, {timestamps:true});

export default mongoose.model('Order', orderSchema);
