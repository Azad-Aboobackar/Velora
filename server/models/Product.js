import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,index:true},
  description:{type:String,required:true},
  price:{type:Number,required:true,min:0},
  discountPrice:{type:Number,min:0},
  category:{type:String,required:true,trim:true,index:true},
  image:{type:String,required:true},
  images:[{type:String,trim:true}],
  stock:{type:Number,required:true,min:0,default:0},
  featured:{type:Boolean,default:false,index:true}
}, {timestamps:true});

productSchema.index({name:'text',description:'text'});
export default mongoose.model('Product', productSchema);
