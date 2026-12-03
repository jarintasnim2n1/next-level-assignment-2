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
    const event = eventResult.rows[0];

    if (!event) {
      const error=  new Error( "Event not found");
      error.statusCode=404;
      throw error
    }
    if (event.organizer_id === user.id) {
      const error= new Error( "Organizers cannot book their own events");
      error.statusCode=403;
      throw error
    }

    const booking = await bookingService.createBooking(
      req.body,
      user.id
    );

    res.status(201).json({
      success:true,  
      message: "Booking created successfully",
      data: booking,
    });
    }
    catch(error:unknown){
          res.send({
        success:false,
        message:error instanceof Error? error.message:"Something went wrong",
        data:error
    })
    }

   
}

const getMyBooking:RequestHandler=async(req, res)=>{
    try{

    }
    catch(error:unknown){
          res.send({
        success:false,
        message:error instanceof Error? error.message:"Something went wrong",
        data:error
    })
    }

}

const cancelBooking:RequestHandler=async(req,res)=>{
    try{
   const numeric = Number(req.params.id);
    if (!Number.isInteger(numeric) || numeric <= 0) {
      const error= new Error("Invalid booking id");
      error.statusCode=400;
      throw error;
    }

    const user = req.user!;
    const bookingId = String(numeric);


    const bookingResult = await pool.query(
      "SELECT attendee_id FROM bookings WHERE id = $1",
      [bookingId]
    );
    const booking = bookingResult.rows[0];
    if(!booking){
        const error= new Error("Booking not found");
        error.statusCode=404;
        throw error
    }

    if(booking.attendee_id !==user.id){
        const error=new Error("Forbidden");
        error.statusCode=403;
        throw error;
    }

    const cancelled=await bookingService.cancelBooking(bookingId);
      res.status(200).json({
      success:true,  
      message: "Booking cancelled successfully",
      data: cancelled,
    });
    }

    catch(error:unknown){
          res.send({
        success:false,
        message:error instanceof Error? error.message:"Something went wrong",
        data:error
    })
    }

}

export const bookingController={
    createBooking,
    getMyBooking,
    cancelBooking
}