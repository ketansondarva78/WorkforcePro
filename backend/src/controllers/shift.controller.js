import Shift from '../models/shift.model.js';import Assignment from '../models/assignment.model.js';
export const list=async(req,res,next)=>{try{res.json(await Shift.find())}catch(e){next(e)}};
export const create=async(req,res,next)=>{try{res.status(201).json(await Shift.create(req.body))}catch(e){next(e)}};
export const update=async(req,res,next)=>{try{res.json(await Shift.findByIdAndUpdate(req.params.id,req.body,{new:true}))}catch(e){next(e)}};
export const remove=async(req,res,next)=>{try{await Shift.findByIdAndDelete(req.params.id);res.json({success:true})}catch(e){next(e)}};
export const assign=async(req,res,next)=>{try{const {employee,shift,date}=req.body;const a=await Assignment.findOneAndUpdate({employee,date},{employee,shift,date},{upsert:true,new:true});res.status(201).json(a)}catch(e){next(e)}};
export const assignments=async(req,res,next)=>{try{const {from,to}=req.query;const q={};if(from&&to)q.date={$gte:new Date(from),$lte:new Date(to)};res.json(await Assignment.find(q).populate('employee').populate('shift'))}catch(e){next(e)}};
