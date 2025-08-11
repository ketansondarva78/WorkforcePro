import jwt from 'jsonwebtoken';
import httpStatus from 'http-status';
import User from '../models/user.model.js';
export const auth = (roles=[]) => async (req,res,next)=>{
  try{
    const header=req.headers.authorization||'';
    const token=header.startsWith('Bearer ')?header.slice(7):null;
    if(!token){ const e=new Error('Unauthorized'); e.statusCode=httpStatus.UNAUTHORIZED; throw e; }
    const payload=jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    const user=await User.findById(payload.sub).select('-password');
    if(!user){ const e=new Error('User not found'); e.statusCode=httpStatus.UNAUTHORIZED; throw e; }
    if(roles.length && !roles.includes(user.role)){ const e=new Error('Forbidden'); e.statusCode=httpStatus.FORBIDDEN; throw e; }
    req.user=user; next();
  }catch(err){ next(err); }
};
