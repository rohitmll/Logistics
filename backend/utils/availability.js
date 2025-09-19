import Vehicle from "../models/Vehicle.js";
import Booking from "../models/Booking.js";

function estimatedRideDurationHours(fromPincode, toPincode) {
  const a = parseInt(fromPincode);
  const b = parseInt(toPincode);
  const distance = Math.abs(a - b) % 24;
  return distance || 1;
}

function timeRangesOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart <= bEnd && bStart <= aEnd;
}

async function findAvailableVehicles({
  capacityRequired,
  fromPincode,
  toPincode,
  startTimeISO,
}) {
  const startTime = new Date(startTimeISO);
  if (isNaN(startTime)) throw new Error("Invalid startTime");

  const estimatedHours = estimatedRideDurationHours(fromPincode, toPincode);

  const endTime = new Date(startTime.getTime() + estimatedHours * 3600 * 1000);

  // vehicles with sufficient capacity
  const vehicles = await Vehicle.find({
    capacityKg: { $gte: capacityRequired },
  }).lean();

  if (vehicles.length === 0)
    return { available: [], estimatedRideDurationHours: estimatedHours };

  // overlapping bookings
  const vehicleIds = vehicles.map((v) => v._id);
  const overlappingBookings = await Booking.find({
    vehicleId: { $in: vehicleIds },
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  }).lean();

  const busyVehicleIds = new Set(
    overlappingBookings.map((b) => String(b.vehicleId))
  );

  const available = vehicles
    .filter((v) => !busyVehicleIds.has(String(v._id)))
    .map((v) => ({ ...v, estimatedRideDurationHours: estimatedHours }));

  return { available, estimatedRideDurationHours: estimatedHours };
}

export { findAvailableVehicles, estimatedRideDurationHours, timeRangesOverlap };
