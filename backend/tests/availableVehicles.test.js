import request from "supertest";
import app from "../app.js";
import Vehicle from "../models/Vehicle.js";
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

  await Vehicle.create({
    name: "Mini Truck",
    capacityKg: 2000,
    tyres: 4,
  });
});

afterAll(async () => {
  await teardownDatabase();
});

describe("GET /api/vehicles/available (integration)", () => {
  test("returns 400 if required query params are missing", async () => {
    const cookie = getCookie();

    const res = await request(app)
      .get("/api/vehicles/available")
      .set("Cookie", cookie)
      .query({ capacityRequired: 1000 });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe(
      "capacityRequired, fromPincode, toPincode, startTime are required."
    );
  });

  test("returns available vehicles", async () => {
    const cookie = getCookie();

    const res = await request(app)
      .get("/api/vehicles/available")
      .set("Cookie", cookie)
      .query({
        capacityRequired: 1000,
        fromPincode: "110001",
        toPincode: "110002",
        startTime: new Date().toISOString(),
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]).toHaveProperty("name");
  });
});
