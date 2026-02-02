import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userServices } from "./user.service";

const getUser= async(req:Request, res:Response)=>{
  try {
    const result= await userServices.getUser();

    if(result.rows.length ===0){
      res.status(404).json({
        success: true,
        message: "No vehicles found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    })
    }
    
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

const updateUser= async(req:Request, res:Response)=>{

  const {name,email,phone,role}=req.body;
  const userRole= req.user?.role;

  try {
    const result= await userServices.updateUser(name,email,phone,role,req.params.userId!,userRole);

    if(result.rows.length === 0){
      res.status(404).json({
        success: true,
        message: "No User found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result.rows[0],
    })
    }
    
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

const deleteUser= async(req:Request, res:Response)=>{
  try {
    const result= await userServices.deleteUser(req.params.userId!)
    if(result.rowCount === 0){
      res.status(404).json({
        success: true,
        message: "No Users found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "User deleted successfully",
    })
    }
    
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

export const userControllers={
    getUser,
    updateUser,
    deleteUser,
}