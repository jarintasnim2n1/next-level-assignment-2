import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

const createEvent=async(payload:IEvent,organizerId:number)=>{
  const {title, description, category, date, location, total_seats,  price}=payload;
  const result= await pool.query(`
    INSERT INTO events(title,description,category, date, location, total_seats,available_seats, price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8) RETURNING *
    `,[title, description, category, date, location, total_seats, price, organizerId])

    return result.rows[0]
}

const getAllEvents=async(search?:string)=>{
  let sql = `SELECT * FROM events ORDER BY created_at DESC`;
  let params: any[] = [];
  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`;
    params = [`%${search}%`];
  }

  const result = await pool.query(sql, params);

  return result.rows;
}

const getEventById=async(id:number)=>{
    const result=await pool.query("SELECT * FROM events WHERE id=$1",[id]);
    const event=result.rows[0];
    if(!event){
    const error = new Error("Event not found");
    error.statusCode = 404;
    throw error;
    }

    const user=await pool.query("SELECT id,name,email FROM users WHERE id=$1",[event.organizer_id]);

    return {...event , organizer:user.rows[0]}
}

const updateEvent=async(id:number,userId:number, payload:Partial<IEvent>)=>{
    const{title,description, category, date, location, total_seats,  price}=payload;
     const client= await pool.connect();

   try{
    await client.query("BEGIN");
    const result1 = await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE", [id]);
  const event = result1.rows[0];
  if (!event) {
    const error = new Error("Event not found");
    error.statusCode = 404;
    throw error;
  }
  if (event.organizer_id !== userId) {
    const error = new Error("Forbidden");
    error.statusCode = 403;
    throw error;
  }

     let availableSeats:number | null=null;

    if(total_seats!==undefined){
        const soldResult=await client.query(
            `
             SELECT COALESCE(SUM(tickets_booked),0 )::int AS sold FROM bookings WHERE event_id=$1 AND status='confirmed'  
            `,[id]
        )

        const sold=soldResult.rows[0].sold;
        const calculated=total_seats-sold;

        if(calculated<0){
            const error= new Error("total seats cannot be lower than tickets already sold");
            error.statusCode=400;
            throw error
        }
        availableSeats=calculated;
    }
   
     const result = await client.query(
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
  await client.query("COMMIT");
  return result.rows[0]


   }catch(error){
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const deleteEvent=async(id:number, userId:number)=>{
  const client= await pool.connect();
  try{
    await client.query("BEGIN");
     
     const result = await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE", [id]);
  const event = result.rows[0];
  if (!event) {
    const error = new Error("Event not found");
    error.statusCode = 404;
    throw error;
  }
  if (event.organizer_id !== userId) {
    const error = new Error("Forbidden");
    error.statusCode = 403;
    throw error;
  }

   const confirmed=await client.query("SELECT id FROM bookings WHERE event_id=$1 AND status='confirmed' ",[id]);
   if(confirmed.rowCount){
    const error=new Error("Cannot delete event with confirmed bookings");
    error.statusCode=400;
    throw error;
   }

  await client.query("DELETE FROM events WHERE id=$1",[id]);

  await client.query("COMMIT");

  }
  catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export const eventService={
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
}