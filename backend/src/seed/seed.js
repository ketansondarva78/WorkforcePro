import dotenv from 'dotenv';dotenv.config();import mongoose from 'mongoose';
import User from '../models/user.model.js';import Employee from '../models/employee.model.js';import Shift from '../models/shift.model.js';
const MONGODB_URI=process.env.MONGODB_URI||'mongodb://localhost:27017/workforcepro';
async function run(){await mongoose.connect(MONGODB_URI);
await Promise.all([User.deleteMany({}),Employee.deleteMany({}),Shift.deleteMany({})]);
const admin=await User.create({email:'admin@workforcepro.io',name:'Admin',role:'admin',password:'Admin@123'});
const mgr=await User.create({email:'manager@workforcepro.io',name:'Manager',role:'manager',password:'Manager@123'});
const u1=await User.create({email:'alice@workforcepro.io',name:'Alice',role:'employee',password:'Password@1'});
const u2=await User.create({email:'bob@workforcepro.io',name:'Bob',role:'employee',password:'Password@1'});
await Employee.create([{user:u1._id,employeeCode:'EMP001',department:'Engineering',designation:'Dev',salary:90000,manager:mgr._id},{user:u2._id,employeeCode:'EMP002',department:'Engineering',designation:'QA',salary:70000,manager:mgr._id}]);
await Shift.create([{name:'General',startTime:'09:00',endTime:'18:00',breakMinutes:60},{name:'Night',startTime:'22:00',endTime:'06:00',breakMinutes:45}]);
console.log('Seeded successfully');await mongoose.disconnect();}
run().catch(e=>{console.error(e);process.exit(1)});
