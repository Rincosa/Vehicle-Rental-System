import express from "express";
import { vehicleControllers } from "./vehicle.controller";
import auth from "../../middleware/auth";


const router= express.Router();

// Vehicles Post
router.post("/",auth('admin'),vehicleControllers.vehicleCreate);

// Vehicles GET
router.get("/",vehicleControllers.getVehicle);

// Vehicles Single GET
router.get("/:vehicleId",vehicleControllers.getSingleVehicle);

// Vehicles PUT
router.put("/:vehicleId",auth('admin'),vehicleControllers.updateVehicle);

// Vehicles Delete
router.delete("/:vehicleId",auth('admin'),vehicleControllers.deleteVehicle)


export const vehicleRoutes= router;