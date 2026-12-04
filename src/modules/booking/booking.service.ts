import { pool } from "../../config/db";
import type { IBooking } from "./booking.interface";

const createBooking=async(payload:IBooking,userId:number)=>{
   const  client= await pool.connect();
    const{event_id, tickets_booked}=payload;
   try{
    await client.query("BEGIN");

   const eventResult= await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE",[event_id]);
   const event=eventResult.rows[0];

   if(!event){
     const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
   }
    if(event.organizer_id===userId){
       const error = new Error("Organizers cannot book their own events");
      error.statusCode = 403;
      throw error;
    }
    if (new Date(event.date) <= new Date()) {
      const error = new Error("Event has already passed");
      error.statusCode = 400;
      throw error;
    }
    if (event.available_seats < tickets_booked) {
      const error = new Error("Insufficient available seats for this event");
      error.statusCode = 400;
      throw error;
    }

    const totalPrice = Number(event.price)*tickets_booked;

    await client.query(
        "UPDATE events SET  available_seats=available_seats -$1 , updated_at=NOW() WHERE id=$2",[tickets_booked,event.id]
    );

    const result= await client.query(
        `INSERT INTO bookings(event_id, attendee_id, tickets_booked,total_price) VALUES($1,$2,$3,$4) RETURNING *`,
        [event.id,userId,tickets_booked, totalPrice]
    )
    await client.query("COMMIT");
    return result.rows[0]
   }catch(error){
    await client.query("ROLLBACK");
    throw error;
   }
   finally{
    client.release();
   }
}

const getMyBooking=async(userId:number)=>{
    const result= await pool.query(
        `SELECT b.id,b.tickets_booked,b.total_price,b.status,b.created_at,e.id As event_id, e.title, e.date,e.location FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.attendee_id=$1 ORDER BY b.created_at DESC`,[userId]
    )
    return result.rows.map((row)=>({
        id:row.id,
        event:{id:row.event_id,
            title:row.title,
            date:row.date,
            location:row.location
        },
        tickets_booked:row.tickets_booked,
        total_price:row.total_price,
        status:row.status,
        created_at:row.created_at
    }))
}

const cancelBooking=async(bookingId:number, userId:number)=>{
    const client= await pool.connect();
   try{
     await client.query("BEGIN");
    const bookingResult=await client.query(
        `SELECT b.* , e.date AS event_date FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.id=$1 FOR UPDATE OF b`,[bookingId]
    );

    const booking=bookingResult.rows[0];

    if (!booking) {
      const error = new Error("Booking not found");
      error.statusCode = 404;
      throw error;
    }
    if(booking.attendee_id !== userId){
       const error = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }
     if (booking.status === "cancelled") {
      const error = new Error("Booking is already cancelled");
      error.statusCode = 409;
      throw error;
    }
    if (new Date(booking.event_date) <= new Date()) {
      const error = new Error("Cannot cancel booking after the event has started");
      error.statusCode = 400;
      throw error;
    }

    const result = await client.query(
      `UPDATE bookings SET status = 'cancelled', updated_at = NOW()
       WHERE id = $1 RETURNING *`,
      [bookingId]
    );
    await client.query(
      "UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2",
      [booking.tickets_booked, booking.event_id]
    );

    await client.query("COMMIT");
    return result.rows[0];
   }
    catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export const bookingService={
    createBooking,
    getMyBooking,
    cancelBooking
}