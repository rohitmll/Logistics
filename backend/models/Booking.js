import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Vehicle",
    },
    fromPincode: { type: String, required: true },
    toPincode: { type: String, required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    customerId: { type: String, required: true },
    estimatedRideDurationHours: { type: Number, required: true },
  },
  { timestamps: true }
);

// index for faster conflict checks
// BookingSchema.index({ vehicleId: 1, startTime: 1, endTime: 1 });

const Booking = mongoose.model("Booking", BookingSchema);
export default Booking;
