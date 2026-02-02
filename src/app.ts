import express, { NextFunction, Request, Response } from "express";
import {Pool} from "pg";
import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { authRoutes } from "./modules/auth/auth.routes";
import { userRoutes } from "./modules/Users/user.routes";
import { vehicleRoutes } from "./modules/Vehicles/vehicle.routes";
import { bookingRoutes } from "./modules/Bookings/booking.routes";
import  "./middleware/cronJob";

const app = express()

initDB();

app.use(express.json());
app.use(express.urlencoded());



app.get('/',logger, (req: Request, res: Response) => {
  res.send('Hello World!')
})

// User Authentication

// Auth
app.use("/api/v1/auth", authRoutes)

// User
app.use("/api/v1/users",userRoutes)



// Vehicles 
app.use("/api/v1/vehicles",vehicleRoutes)

// Bookings
app.use("/api/v1/bookings",bookingRoutes)


app.use((req,res)=>{
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  })
})


export default app;