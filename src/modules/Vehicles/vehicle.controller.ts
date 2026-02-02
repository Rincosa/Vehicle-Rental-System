import { Request, Response } from "express";
import { vehicleServices } from "./vehicle.service";

// create vehicle
const vehicleCreate= async (req: Request, res: Response)=>{
  const {vehicle_name,type,registration_number,daily_rent_price,availability_status}= req.body;

  try {
    const result= await vehicleServices.vehicleCreate(vehicle_name,type,registration_number,daily_rent_price,availability_status);

    console.log(result.rows[0]);

    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: result.rows[0]
    })

  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

// get vehicle all
const getVehicle= async(req:Request, res:Response)=>{
  try {
    const result= await vehicleServices.getVehicle();

    if(result.rows.length ===0){
      res.status(200).json({
        success: true,
        message: "No vehicles found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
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

// get single vehicle
const getSingleVehicle= async(req:Request, res:Response)=>{
  try {
    const result= await vehicleServices.getSingleVehicle(req.params.vehicleId!);
    if(result.rows.length === 0){
      res.status(404).json({
        success: true,
        message: "No vehicles found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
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

// put vehicle
const updateVehicle= async(req:Request, res:Response)=>{

  const {vehicle_name,type,daily_rent_price,availability_status}=req.body;

  try {
    const result= await vehicleServices.updateVehicle(vehicle_name,type,daily_rent_price,availability_status,req.params.vehicleId!);
    
    if(result.rows.length === 0){
      res.status(404).json({
        success: true,
        message: "No vehicles found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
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

const deleteVehicle= async(req:Request, res:Response)=>{
  try {
    const result= await vehicleServices.deleteVehicle(req.params.vehicleId!);
    if(result.rowCount === 0){
      res.status(404).json({
        success: true,
        message: "No vehicles found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
    })
    }
    
  } catch (err:any) {
    res.status(500).json({
      success: false,
      message: err.message,
    })
  }
}

export const vehicleControllers={
    vehicleCreate,
    getVehicle,
    getSingleVehicle,
    updateVehicle,
    deleteVehicle,
}