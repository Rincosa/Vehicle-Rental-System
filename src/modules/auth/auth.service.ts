import { pool } from "../../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config";

const createUser= async (name:string,email:string,password:string,phone:string,role:string)=>{

        const hashedPass= await bcrypt.hash(password as string, 10);

       const result= await pool.query(`INSERT INTO users(name,email,password,phone,role) values ($1,$2,$3,$4,$5) RETURNING id,name,email,phone,role`,[name,email,hashedPass,phone,role])
 
       return result;
}

const signInUser= async(email:string, password:string)=>{
    console.log("first")
    const result= await pool.query(`SELECT * FROM users WHERE email=$1`,[email]);

    if(result.rows.length ===0){
        return null;
    }

    const resultUser= result.rows[0];

    const match= await bcrypt.compare(password, resultUser.password);

    if(!match){
        return false;
    }

    const jwtSecret= config.secret as string;
    const token= jwt.sign({name: resultUser.name, email: resultUser.email, role: resultUser.role, id: resultUser.id}, jwtSecret,{
        expiresIn: "7d",

    })

    const user:any= {"id":resultUser.id,"name":resultUser.name,"email":resultUser.email,"phone":resultUser.phone,"role":resultUser.role};
    console.log(token,user)
    return {token,user};
}

export const authServices={
    createUser,
    signInUser
}