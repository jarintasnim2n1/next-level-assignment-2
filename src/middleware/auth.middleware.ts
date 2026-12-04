import type { NextFunction, Request, RequestHandler, Response } from "express";
import { jwtHelpers } from "../utils/jwtHelper";
import type { JwtPayload } from "jsonwebtoken";


const verifyToken:RequestHandler=async(req, res, next)=>{
    const header= req.headers.authorization;

    if(!header){
        throw new Error("Access Denied! Token not found!")
    }
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : header;
    try{
     const decoded= jwtHelpers.verifyToken(header);
    
     req.user= decoded as JwtPayload;
     next();
    }catch(error){
        throw new Error("Invalid or expired token.")
    }
}

const authorizedRoles=(...roles:string[])=>{
    return (req:Request, res:Response, next:NextFunction)=>{
        if(!req.user || !roles.includes(req.user.role)){
            const error= new Error("Forbidden:You don't have access");
             error.statusCode=403;
             throw error
        }
        next()
    }
}

export const authMiddleware={verifyToken, authorizedRoles}