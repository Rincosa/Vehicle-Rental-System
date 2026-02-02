import express from "express";
import { userControllers } from "./user.controller";
import auth from "../../middleware/auth";
import { adminOrOwn } from "../../middleware/adminOrOwn";


const router= express.Router();

// User GET
router.get("/",auth("admin"),userControllers.getUser)

// User PUT
router.put("/:userId",auth('admin','customer'),adminOrOwn,userControllers.updateUser)

// User Delete
router.delete("/:userId",auth('admin'),userControllers.deleteUser)

export const userRoutes= router;