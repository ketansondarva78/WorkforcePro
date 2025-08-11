import mongoose from 'mongoose';
const payrollItemSchema=new mongoose.Schema({
  employee:{type:mongoose.Schema.Types.ObjectId,ref:'Employee',required:true},
  daysWorked:{type:Number,default:0},
  daysLeave:{type:Number,default:0},
  hoursWorked:{type:Number,default:0},
  overtimeHours:{type:Number,default:0},
  base:{type:Number,default:0},
  overtimePay:{type:Number,default:0},
  allowances:{type:Number,default:0},
  bonus:{type:Number,default:0},
  deductions:{type:Number,default:0},
  tax:{type:Number,default:0},
  gross:{type:Number,default:0},
  net:{type:Number,default:0}
},{_id:false});
const payrollRunSchema=new mongoose.Schema({
  name:{type:String,required:true},
  from:{type:Date,required:true},
  to:{type:Date,required:true},
  status:{type:String,enum:['draft','finalized'],default:'draft'},
  items:[payrollItemSchema],
  config:{
    overtimeRatePerHour:{type:Number,default:0},
    allowancesFixed:{type:Number,default:0},
    deductionsFixed:{type:Number,default:0},
    taxPercent:{type:Number,default:0},
    bonusByEmployee:{type:Map,of:Number,default:{}}
  },
  notes:String
},{timestamps:true});
export default mongoose.model('PayrollRun', payrollRunSchema);
