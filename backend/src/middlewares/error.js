import httpStatus from 'http-status';
import logger from '../utils/logger.js';
export const notFound = (req,res,next)=>{ const e=new Error('Not found'); e.statusCode=httpStatus.NOT_FOUND; next(e); };
export const errorConverter = (err,req,res,next)=>{ if(!err.statusCode) err.statusCode=httpStatus.INTERNAL_SERVER_ERROR; next(err); };
export const errorHandler = (err,req,res,next)=>{
  const status = err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  const response = { code: status, message: err.message || httpStatus[status] };
  if (process.env.NODE_ENV !== 'production') response.stack = err.stack;
  logger.error({err}, 'API error');
  res.status(status).json(response);
};
