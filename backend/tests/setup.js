import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import bcrypt from "bcryptjs";

import app from "../app.js";
import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";
import Booking from "../models/Booking.js";

let mongoServer;
let cookie;
let vehicleId;

export const setupDatabase = async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Create test user
  const hashedPassword = await bcrypt.hash("123456", 10);
  await User.create({
    name: "Test Admin",
    email: "admin@test.com",
    password: hashedPassword,
    role: "admin",
    isActive: true,
  });

  // Login to get cookie
  const loginRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@test.com", password: "123456" });

  cookie = loginRes.headers["set-cookie"];

  // Create a test vehicle
  const vehicle = await Vehicle.create({
    name: "Mini Truck",
    capacityKg: 2000,
    tyres: 4,
  });

  vehicleId = vehicle._id.toString();
};

export const clearCollections = async () => {
  //   await Vehicle.deleteMany({});
  await Booking.deleteMany({});
};

//  Teardown DB and stop in-memory server
export const teardownDatabase = async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  if (mongoServer) await mongoServer.stop();
};

export const getCookie = () => cookie;

export const getVehicleId = () => vehicleId;
