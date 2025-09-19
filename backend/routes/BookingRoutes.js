import express from "express";
import { createBooking } from "../controllers/bookingController.js";
import { authMiddleware, checkRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, checkRole(["admin", "user"]), createBooking);

export default router;
