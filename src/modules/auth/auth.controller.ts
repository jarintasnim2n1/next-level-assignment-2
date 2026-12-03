import type { RequestHandler } from "express";
import { authService } from "./auth.service";

const register:RequestHandler= async(req, res, next)=>{
  try{
   const {name, email,password,role}=req.body;
     if (!name) {
    return res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "name", message: "name is required" }] });
    
  }
  if (!email) {
   return res.status(400).json({ 
    success: false, 
    message: "Validation Error", 
    errors: [{ field: "email", message: "email is required" }] });
   
  }
  if (!password) {
    return res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "password", message: "password is required" }] });
    
  }
  if (role !== undefined && role !== "attendee" && role !== "organizer") {
   return res.status(400).json({ 
    success: false, 
    message: "Validation Error", 
    errors: [{ field: "role", message: "role must be attendee or organizer" }] });
    
  }

   const result = await authService.register(req.body);
    res.status(201).send({
        success:true,
        message:"User Registered successfully",
        data: result
    })

  }catch(error:unknown){
    res.send({
        success:false,
        message:error instanceof Error? error.message:"Something went wrong",
        data:error
    })
  }
}

const login:RequestHandler=async(req,res,next)=>{
    try{
      const {email, password}=req.body;
      if (!email) {
     return res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "email", message: "email is required" }] });
    
  }
  if (!password) {
    return res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "password", message: "password is required" }] });
    
  }
      const {user, token}= await authService.login(email, password);
       console.log("user token:",token);
        res.status(201).send({
        success:true,    
        message:"User login successfully",
        data: {token, user}
    })
    }catch(error:unknown){
       res.send({
        success:false,
        message:error instanceof Error? error.message:"Something went wrong",
        data:error
    })
    }
}

export const authController={register, login}
