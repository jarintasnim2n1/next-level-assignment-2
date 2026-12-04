import type { RequestHandler } from "express";
import { pool } from "../../config/db";
import { eventService } from "./event.service";

const createEvent:RequestHandler=async(req,res,next)=>{
    try{
     const { title, description, category, date, location, total_seats, price } = req.body ;

  if (!title) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "title", message: "title is required" }] });
    return;
  }
  if (!description) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "description", message: "description is required" }] });
    return;
  }
  if (!category) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "category", message: "category is required" }] });
    return;
  }
  if (!date) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "date", message: "date is required" }] });
    return;
  }
  if (!location) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "location", message: "location is required" }] });
    return;
  }
  if (typeof total_seats !== "number" || total_seats <= 0) {
    res.status(400).json({ 
        success: false, 
        message: "Validation Error", 
        errors: [{ field: "total_seats", message: "total_seats must be greater than 0" }] });
    return;
  }
  if (typeof price !== "number" || price < 0) {
    res.status(400).json({ 
         success: false,
         message: "Validation Error", 
         errors: [{ field: "price", message: "price must be 0 or greater" }] });
    return;
  }

  const event = await eventService.createEvent(req.body, req.user!.id);
  res.status(201).json({
    success:true,
    message:"Event created successfully",
    data:event
  });
    }catch(error){
       next(error)
}
}
const updateEvent:RequestHandler=async(req,res,next)=>{
    try{

     const user=req.user!;
     const id=Number(req.params.id);
     if(!Number.isInteger(id) ||id<=0){
        const error= new Error("Invalid event id");
        error.statusCode=400;
        throw error;
     }
    const { title, description, category, date, location, total_seats, price } = req.body;
         
        const textFields = ["title", "description", "category", "date", "location"];
        const allFields = [...textFields, "total_seats", "price"];
          
        const body=req.body;
         if (allFields.every((field) => body[field] === undefined)) {
          const error= new Error("No fields provided to update");
          error.statusCode=400;
          throw error;
         }

         if(textFields.some((field) => body[field] === "")){
           const error= new Error("Fields cannot be empty");
          error.statusCode=400;
          throw error;
         }

          if (total_seats !== undefined && (!Number.isInteger(total_seats) || total_seats <= 0)) {
            const error= new Error("total_seats must be greater than 0");
          error.statusCode=400;
          throw error;
          }

          if (price !== undefined && (typeof price !== "number" || price < 0)){
             const error= new Error("price must be 0 or greater");
          error.statusCode=400;
          throw error;
          }
        const findUser= await pool.query("SELECT * FROM events WHERE id=$1",[id]);
            const event=findUser.rows[0];
            if(!event){
                const error= new Error("Event not found");
                error.statusCode=404;
                throw error;
            }
        
            if (user.role !== "organizer" || event.organizer_id !== user.id) {
             const error= new Error("Forbidden");
             error.statusCode=403;
             throw error;
          }

          const result= await eventService.updateEvent(id,req.user!.id,req.body);

          res.status(200).json({
            success:true,
            message:"Event updated successfully",
            data:result
          })
     }
    catch(error){
     next(error)
    }
}

const getAllEvents:RequestHandler=async(req,res,next)=>{
try{
    const search = typeof req.query.search === "string" ? req.query.search : undefined;
    const result=await eventService.getAllEvents(search as string);
    res.status(200).json({
        success:true,
        message:"Events retrieved successfully",
        data:result
    })
}catch(error){
next(error)
}

}

const getEventById:RequestHandler=async(req, res, next)=>{

    try{
      const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid event id");
      error.statusCode = 400;
      throw error;
    }
    
     const result = await eventService.getEventById(id);
       res.status(200).json({
            success:true,
            message:"Event retrieved successfully",
            data:result
          })

    }
     catch(error){
         next(error)
    }
}

const deleteEvent:RequestHandler=async(req,res,next)=>{
    try{
     const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid event id");
      error.statusCode = 400;
      throw error;
    }

     const result = await eventService.deleteEvent(id, req.user!.id);
       res.status(200).json({
            success:true,
            message:"Event deleted successfully",
            data:null
          })
    }
    catch(error){
        next(error)
    }
}

export const eventController={
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
}