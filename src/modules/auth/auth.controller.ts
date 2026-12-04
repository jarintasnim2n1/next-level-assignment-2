import type { RequestHandler } from "express";
import { authService } from "./auth.service";

const signup:RequestHandler=async(req,res,next)=>{
  try{
    const {name, email, password, role} = req.body ?? {};

    if (!name) {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "name", message: "name is required" }] });
    }
    if (!email) {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "email", message: "email is required" }] });
    }
    if (!password) {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "password", message: "password is required" }] });
    }
    if (role !== undefined && role !== "attendee" && role !== "organizer") {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "role", message: "role must be attendee or organizer" }] });
    }

    const result = await authService.signup(req.body);
    res.status(201).json({
      success:true,
      message:"User registered successfully",
      data: result
    })
  }catch(error){
    next(error)
  }
}

const login:RequestHandler=async(req,res,next)=>{
  try{
    const {email, password} = req.body ?? {};

    if (!email) {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "email", message: "email is required" }] });
    }
    if (!password) {
      return res.status(400).json({ success: false, message: "Validation Error",
        errors: [{ field: "password", message: "password is required" }] });
    }

    const {user, token} = await authService.login(email, password);
    res.status(200).json({
      success:true,
      message:"Login successful",
      data: {token, user}
    })
  }catch(error){
    next(error)
  }
}

export const authController={
  signup, 
  login}