import type { RequestHandler } from "express";
import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

const createEvent=async(payload:IEvent,organizerId:number)=>{
  const {title, description, category, date, location, total_seats,  price}=payload;
  const available_seats=total_seats;
  const result= await pool.query(`
    INSERT INTO events(title,description,category, date, location, total_seats,available_seats, price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *
    `,[title, description, category, date, location, total_seats,available_seats, price, organizerId])

    return result.rows[0]
}

const getAllEvents=async(search:string)=>{
  let sql = `SELECT * FROM events`;
  let params: any[] = [];
  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`;
    params = [`%${search}%`];
  }

  const result = await pool.query(sql, params);

  return result.rows;
}

const getEventById=async(id:string)=>{
    const result=await pool.query("SELECT * FROM events WHERE id=$1",[id]);
    const event=result.rows[0];
    if(!event){
    const error = new Error("Event not found");
    error.statusCode = 404;
    throw error;
    }

    const user=await pool.query("SELECT id,name,email FROM users WHERE id=$1",[event.organizer_id]);

    const {created_at, updated_at,...rest}=event;

    return {...rest , organizer:user.rows[0]}
}

const updateEvent=async(id:string, payload:Partial<IEvent>)=>{
    const{title,description, category, date, location, total_seats,  price}=payload;
     
    

    let availableSeats:number | null=null;

    if(total_seats!==undefined){
        const soldResult=await pool.query(
            `
             SELECT COALESCE(SUM(tickes_booked),0 )::int AS sold FROM bookings WHERE event_id=$1 AND status='confirmed'  
            `,[id]
        )

        const sold=soldResult.rows[0].sold;
        const calculated=total_seats-sold;

        if(calculated<0){
            const error= new Error("total seats cannot be loweer than tickets already sold");
            error.statusCode=400;
            throw error
        }
        availableSeats=calculated;
    }
   
     const result = await pool.query(
    `UPDATE events
        SET title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3, category),
            date = COALESCE($4, date),
            location = COALESCE($5, location),
            total_seats = COALESCE($6, total_seats),
            price = COALESCE($7, price),
            available_seats = COALESCE($8, available_seats),
            updated_at = NOW()
      WHERE id = $9
      RETURNING *`,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      availableSeats,
      id,
    ]
  );
  return result.rows[0]


}

const deleteEvent=async(id:string)=>{
   const confirmed=await pool.query("SELECT id FROM bookings WHERE event_id=$1 AND status='confirmed' ",[id]);
   if(confirmed.rowCount){
    const error=new Error("Cannot delete event with confirmed bookings");
    error.statusCode=400;
    throw error;
   }

  const result= await pool.query("DELETE FROM events WHERE id=$1",[id]);

  return result.rows;
}

export const eventService={
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
}