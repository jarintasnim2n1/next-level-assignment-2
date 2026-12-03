import type { NextFunction, Request, Response } from "express";

const globalErrorHandler=(err:any, req:Request, res:Response,next:NextFunction)=>{
    let statusCode=err.statusCode??500;
    let message= err.message|| "Internal Server Error";
    let errDetails=err;
    
    if (err.code === "23505") {
    statusCode = 409;
    message = "Email already registered";
  }
     if (statusCode === 500) {
    message = "Internal Server Error";
  }
  
    res.status(statusCode).json({
    success: false,
    message,
    
  });
}

export default globalErrorHandler