import { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import { getAvailableVehicles } from "../services/vehicleApi";
import { createBooking } from "../services/bookingApi";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/errorUtils";

const BookingForm = () => {
  const [form, setForm] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
    customerId: "",
    vehicleId: "",
  });

  // const [customers, setCustomers] = useState([]);
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckAvailability = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await getAvailableVehicles({
        capacityRequired: form.capacityRequired,
        fromPincode: form.fromPincode,
        toPincode: form.toPincode,
        startTime: form.startTime,
      });
      setAvailableVehicles(res.data || []);
      if (!res.data?.length) {
        setMessage("No vehicles available for the selected criteria.");
      } else {
        setMessage("");
      }
    } catch (err) {
      const msg = getErrorMessage(err, "Error fetching vehicles");
      setMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (vehicleId) => {
    setLoading(true);
    setMessage("");

    try {
      const res = await createBooking({
        vehicleId,
        fromPincode: form.fromPincode,
        toPincode: form.toPincode,
        startTime: form.startTime,
        customerId: "66f5b4e7c1234567890abcd1", // hardcoded for now
      });
      setMessage(res.message || "Booking successful!");
      toast.success(res.message);
      handleCheckAvailability();
    } catch (err) {
      const msg = getErrorMessage(err, "Booking failed");
      setMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 900, mx: "auto" }}>
      <Typography variant="h4" gutterBottom>
        Search & Book Vehicle
      </Typography>

      {/* Search Form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: "grid", gap: 2 }}>
          <TextField
            label="Capacity Required"
            name="capacityRequired"
            value={form.capacityRequired}
            onChange={handleChange}
            required
          />
          <TextField
            label="From Pincode"
            name="fromPincode"
            value={form.fromPincode}
            onChange={handleChange}
            required
          />
          <TextField
            label="To Pincode"
            name="toPincode"
            value={form.toPincode}
            onChange={handleChange}
            required
          />
          <TextField
            label="Start Date & Time"
            type="datetime-local"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            required
          />

          <Button
            variant="contained"
            onClick={handleCheckAvailability}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search Availability"}
          </Button>
        </Box>
      </Paper>

      {/* Results */}
      {availableVehicles.length > 0 && (
        <Grid container spacing={2}>
          {availableVehicles.map((v) => (
            <Grid item xs={12} sm={6} md={4} key={v._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{v.name}</Typography>
                  <Typography>Capacity: {v.capacity}</Typography>
                  <Typography>Tyres: {v.tyres}</Typography>
                  <Typography>
                    Estimated Ride Duration: {v.estimatedRideDurationHours} hrs
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="outlined"
                    onClick={() => handleBook(v._id)}
                    disabled={loading}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Status Message */}
      {message && (
        <Typography
          variant="body1"
          sx={{ mt: 3 }}
          color={message.includes("success") ? "green" : "error"}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};

export default BookingForm;
