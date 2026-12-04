import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelper";
import { passwordHelpers } from "../../utils/passwordHelper";
import type { IUser } from "./auth.interface";

const signup=async(payload:IUser)=>{
    const {name, email, role="attendee", password}=payload;

    const hashPassword= await passwordHelpers.hashPassword(password);
    const result= await pool.query(`
         INSERT INTO users(name,email,password, role) VALUES($1,$2,$3,$4) RETURNING *
        `,[name, email, hashPassword, role]);
    const { password: _, ...user } = result.rows[0];
    return user;
}

const login=async(email:string, password:string)=>{
    const isUserExists= await pool.query<IUser>(
        "SELECT * FROM users WHERE email=$1",[email]
    )
    const user= isUserExists.rows[0];

    if(!user || !(await passwordHelpers.compareHash(password, user.password))){
        const error= new Error("Invalid Email or Password");
        error.statusCode=401;
        throw error
    }

    const token= jwtHelpers.generateToken({
        id:user.id,
        email:user.email,
        role:user.role
    })
    const { password: _, ...safeUser } = user;
    return {user:safeUser, token}
}

export const authService={login, signup}