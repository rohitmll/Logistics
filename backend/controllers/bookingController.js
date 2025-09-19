import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";
import { estimatedRideDurationHours } from "../utils/availability.js";
import ApiError from "../utils/ApiError.js";

export const createBooking = async (req, res, next) => {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId } =
      req.body;

    if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
      throw new ApiError(
        "vehicleId, fromPincode, toPincode, startTime, customerId are required.",
        400
      );
    }

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      throw new ApiError("Vehicle not found.", 404);
    }

    // total duration
    const estimatedRideDurationHr = estimatedRideDurationHours(
      fromPincode,
      toPincode
    );

    const startDate = new Date(startTime);
    if (isNaN(startDate.getTime())) {
      throw new ApiError("Invalid startTime", 400);
    }

    // End time
    const endTime = new Date(
      startDate.getTime() + estimatedRideDurationHr * 3600 * 1000
    );

    // Check for overlapping bookings
    const conflict = await Booking.findOne({
      vehicleId: vehicle._id,
      startTime: { $lt: endTime },
      endTime: { $gt: startDate },
    });

    if (conflict) {
      throw new ApiError(
        "Vehicle already booked for overlapping time slot",
        409
      );
    }

    const createdBooking = await Booking.create({
      vehicleId,
      fromPincode,
      toPincode,
      startTime: startDate,
      endTime,
      customerId,
      estimatedRideDurationHours: estimatedRideDurationHr,
    });

    return res
      .status(201)
      .json({ success: true, message: "Vehicle Booked", data: createdBooking });
  } catch (error) {
    next(error);
  }
};
