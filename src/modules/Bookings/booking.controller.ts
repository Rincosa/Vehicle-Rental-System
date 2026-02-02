import { Request, Response } from "express";
import { pool } from "../../config/db";
import { bookingServices } from "./booking.service";


const createBooking=async (req: Request, res: Response)=>{
  const {customer_id,vehicle_id,rent_start_date,rent_end_date}= req.body;

  try {
      const result= await bookingServices.createBooking(customer_id,vehicle_id,rent_start_date,rent_end_date);
      console.log(result[0]);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: {
        ...result[0].rows[0],
        vehicle: {
          vehicle_name: result[1],
          daily_rent_price: result[2],
        }
      }
    })

  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
      errors: err.errors || err.message
    })
  }
}

const getBooking=async(req:Request, res:Response)=>{
  
  try {
    console.log(req.user?.id)
    const result = await bookingServices.getBooking(req.user?.role,req.user?.id);

    

    if(result.rows.length ===0){
      res.status(404).json({
        success: true,
        message: "No Bookings found",
        data: []
      })
    }else{
      res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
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

const updateBooking = async (req: Request, res: Response) => {
  const { status } = req.body;

  if (req.user?.role === "customer" && status === "cancelled") {
    const bookingResult = await pool.query(
      `SELECT * FROM bookings WHERE id = $1`,
      [req.params.bookingId!]
    );

    const { rent_start_date } = bookingResult.rows[0];
    const now = new Date();

    if (now >= rent_start_date) {
      return res.status(400).json({
        error: "INVALID_ACTION",
        message: "Cannot cancel after booking has started",
      });
    }
  }

  try {
    const result = await bookingServices.updateBooking(
      status,
      req.params.bookingId!
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No Booking found",
        data: [],
      });
    }

    if ((req.user?.role === "admin" && status === "returned") || status === "cancelled") {
      const bookingResult = await pool.query(
        `SELECT * FROM bookings WHERE id = $1`,
        [req.params.bookingId!]
      );

      const { vehicle_id } = bookingResult.rows[0];

      await pool.query(
        `UPDATE vehicles SET availability_status = $1 WHERE id = $2`,
        ["available", vehicle_id]
      );
    }

    return res.status(200).json({
      success: true,
      message: status==="cancelled" ?"Booking cancelled successfully": "Booking marked as returned. Vehicle is now available",
      data: status==="cancelled" ? result.rows[0] :{
        ...result.rows[0],
        "vehicle": {
      "availability_status": "available"
    }
      },
    });

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


export const bookingControllers={
    createBooking,
    getBooking,
    updateBooking,
}