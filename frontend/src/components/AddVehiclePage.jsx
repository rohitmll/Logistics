import React, { useState } from "react";
import { TextField, Button, Typography, Box, Alert } from "@mui/material";
import { addVehicle } from "../services/vehicleApi";
import { getErrorMessage } from "../utils/errorUtils";
import { toast } from "react-toastify";

const AddVehiclePage = () => {
  const [form, setForm] = useState({
    name: "",
    capacity: "",
    tyres: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await addVehicle({
        name: form.name,
        capacityKg: form.capacity,
        tyres: form.tyres,
      });
      setMessage(res.message);
      toast.success(res.message);
      setForm({ name: "", capacity: "", tyres: "" });
    } catch (err) {
      const msg = getErrorMessage(err, "Failed to add vehicle.");
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 5,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Add Vehicle
      </Typography>

      {message && <Alert severity="success">{message}</Alert>}
      {error && <Alert severity="error">{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          margin="normal"
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Capacity (KG)"
          name="capacity"
          type="number"
          value={form.capacity}
          onChange={handleChange}
          required
        />
        <TextField
          fullWidth
          margin="normal"
          label="Tyres"
          name="tyres"
          type="number"
          value={form.tyres}
          onChange={handleChange}
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? "Adding..." : "Add Vehicle"}
        </Button>
      </form>
    </Box>
  );
};

export default AddVehiclePage;
