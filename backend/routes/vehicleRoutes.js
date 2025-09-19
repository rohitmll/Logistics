import express from "express";
import {
  availableVehicles,
  createVehicle,
} from "../controllers/vehicleController.js";
import { authMiddleware, checkRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, checkRole(["admin"]), createVehicle);
router.get(
  "/available",
  authMiddleware,
  checkRole(["admin", "user"]),
  availableVehicles
);

export default router;
