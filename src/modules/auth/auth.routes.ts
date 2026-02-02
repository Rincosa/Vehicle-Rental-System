import express, { Request, Response } from "express";
import { pool } from "../../config/db";
import { authControllers } from "./auth.controller";

const router= express.Router();

router.post("/signup",authControllers.createUser);

router.post("/signin",authControllers.signInUser);


export const authRoutes= router;