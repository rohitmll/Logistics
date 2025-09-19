import request from "supertest";
import app from "../app.js";
import Vehicle from "../models/Vehicle.js";
import { jest } from "@jest/globals";
import {
  setupDatabase,
  teardownDatabase,
  clearCollections,
  getCookie,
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

describe("POST /api/vehicles (integration)", () => {
  test("returns 400 if required fields are missing", async () => {
    const cookie = getCookie();

    const res = await request(app)
      .post("/api/vehicles")
      .set("Cookie", cookie)
      .send({ name: "Mini Truck" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Name, capacityKg, tyres are required.");
  });

  test("creates a vehicle in DB", async () => {
    const cookie = getCookie();

    const res = await request(app)
      .post("/api/vehicles")
      .set("Cookie", cookie)
      .send({ name: "Truck", capacityKg: 5000, tyres: 6 });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe("Truck");

    const vehicleInDb = await Vehicle.findOne({ name: "Truck" });
    expect(vehicleInDb).not.toBeNull();
    expect(vehicleInDb.capacityKg).toBe(5000);
    expect(vehicleInDb.tyres).toBe(6);
  });
});
