import request from "supertest";
import app from "../app.js";
import Booking from "../models/Booking.js";
import { jest } from "@jest/globals";
import {
  setupDatabase,
  teardownDatabase,
  clearCollections,
  getCookie,
  getVehicleId,
} from "./setup.js";

jest.setTimeout(60000);

beforeAll(async () => {
  await setupDatabase();
});

beforeEach(async () => {
  await clearCollections();
});

afterAll(async () => {
  await teardownDatabase();
});

describe("POST /api/bookings (integration)", () => {
  test("returns 400 if required fields are missing", async () => {
    const cookie = getCookie();
    const vehicleId = getVehicleId();

    const res = await request(app)
      .post("/api/bookings")
      .set("Cookie", cookie)
      .send({ vehicleId });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe(
      "vehicleId, fromPincode, toPincode, startTime, customerId are required."
    );
  });

  test("creates a booking in DB", async () => {
    const cookie = getCookie();
    const vehicleId = getVehicleId();

    const res = await request(app)
      .post("/api/bookings")
      .set("Cookie", cookie)
      .send({
        vehicleId,
        fromPincode: "110001",
        toPincode: "110002",
        startTime: new Date().toISOString(),
        customerId: "12345",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.vehicleId).toBe(vehicleId);

    const bookingInDb = await Booking.findOne({ vehicleId });
    expect(bookingInDb).not.toBeNull();
  });
});
