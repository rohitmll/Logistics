import Vehicle from "../models/Vehicle.js";
import { findAvailableVehicles } from "../utils/availability.js";
import ApiError from "../utils/ApiError.js";

export const createVehicle = async (req, res, next) => {
  try {
    const { name, capacityKg, tyres } = req.body;
    if (!name || !capacityKg || !tyres) {
      throw new ApiError("Name, capacityKg, tyres are required.", 400);
    }
    const vehicle = await Vehicle.create({ name, capacityKg, tyres });
    return res.status(201).json({
      success: true,
      message: "Vehicle added successfully.",
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

export const availableVehicles = async (req, res, next) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      throw new ApiError(
        "capacityRequired, fromPincode, toPincode, startTime are required.",
        400
      );
    }

    const parsedCapacity = parseInt(capacityRequired, 10);
    if (isNaN(parsedCapacity)) {
      throw new ApiError("capacityRequired must be a valid number", 400);
    }

    const startDate = new Date(startTime);
    if (isNaN(startDate.getTime())) {
      throw new ApiError(
        "Invalid startTime format. Use ISO date string (e.g., 2025-09-18T10:00:00Z).",
        400
      );
    }

    const { available, estimatedRideDurationHours } =
      await findAvailableVehicles({
        capacityRequired: parsedCapacity,
        fromPincode,
        toPincode,
        startTimeISO: startDate.toISOString(),
      });

    return res.status(200).json({
      success: true,
      data: available,
    });
  } catch (error) {
    next(error);
  }
};
