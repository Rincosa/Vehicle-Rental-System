import { Request, Response } from "express";
import { pool } from "../../config/db";
import { authServices } from "./auth.service";

const createUser= async (req: Request, res: Response)=>{
  const {name,email,password,phone,role}= req.body;

  try {
    const result= await authServices.createUser(name,email,password,phone,role)

    console.log(result.rows[0]);

    res.status(201).json({
      success: true ,
      message: "User registered successfully",
      data: result.rows[0]
    })

  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

const signInUser= async (req: Request, res: Response)=>{
  const {email,password}=req.body;
  try {
    const result= await authServices.signInUser(email,password);

    

    res.status(200).json({
      success: true ,
      message: "Login successful",
      data: result,
    })

  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
  
}

export const authControllers={
    createUser,
    signInUser,
}