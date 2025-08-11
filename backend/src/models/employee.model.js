import mongoose from 'mongoose';
const employeeSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},employeeCode:{type:String,unique:true,required:true},department:{type:String,index:true},designation:String,joinDate:Date,manager:{type:mongoose.Schema.Types.ObjectId,ref:'User'},salary:{type:Number,default:0}},{timestamps:true});
export default mongoose.model('Employee', employeeSchema);
