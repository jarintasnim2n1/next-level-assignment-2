import type { RequestHandler } from "express";
import { pool } from "../../config/db";
import { bookingService } from "./booking.service";

const createBooking:RequestHandler=async(req,res,next)=>{
    try{
     const user = req.user!;
    const { event_id, tickets_booked } = req.body;

    const eventResult = await pool.query(
      "SELECT organizer_id FROM events WHERE id = $1",
      [event_id]
    );
   
    if (!Number.isInteger(event_id) || event_id <= 0) {
      const error=  new Error( "event_id must be a positive integer");
      throw error
    }
    if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
      const error= new Error( "tickets_booked must be greater than 0");
      throw error
    }

    const booking = await bookingService.createBooking(
      {event_id, tickets_booked},
      user.id
    );

    res.status(201).json({
      success:true,  
      message: "Tickets booked successfully",
      data: booking,
    });
    }
    catch(error){
        next(error)
    }

   
}

const getMyBooking:RequestHandler=async(req, res,next)=>{
    try{
      const bookings = await bookingService.getMyBooking(req.user!.id);
    res.status(200).json({ success: true, message: "Bookings retrieved successfully", data: bookings });
    }
    catch(error){
          next(error);
    }

}

const cancelBooking:RequestHandler=async(req,res,next)=>{
    try{
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid booking id");
      error.statusCode = 400;
      throw error;
    }

    const cancelled=await bookingService.cancelBooking(id, req.user!.id);
      res.status(200).json({
      success:true,  
      message: "Booking cancelled successfully",
      data: cancelled,
    });
    }

    catch(error){
         next(error)
    }

}

export const bookingController={
    createBooking,
    getMyBooking,
    cancelBooking
}