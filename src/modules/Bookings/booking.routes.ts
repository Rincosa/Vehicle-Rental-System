import express from "express"
import { bookingControllers } from "./booking.controller";
import auth from "../../middleware/auth";

const router= express.Router();

// Booking POST
router.post("/",auth('admin','customer'),bookingControllers.createBooking);

// Booking GET
router.get("/",auth('admin','customer'),bookingControllers.getBooking);

// Booking PUT
router.put("/:bookingId",auth('admin','customer'),bookingControllers.updateBooking);

export const bookingRoutes=router;