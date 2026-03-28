import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import { createApp } from "../src/app.js";
import { Column } from "../src/models/Column.js";
import { env } from "../src/config/env.js";

const app = createApp();

// Token valide pour faire les tests
function generateToken(): string {
  return jwt.sign(
    { id: "test-user-id", email: "test@test.com" },
    env.JWT_SECRET,
    { expiresIn: "1h" },
  );
}

describe("Columns API", () => {
  let token: string;

  beforeEach(() => {
    token = generateToken();
  });

  // GET /api/columns

  describe("GET /api/columns", () => {
    it("should return 200 with an empty array when no columns exist", async () => {
      const res = await request(app)
        .get("/api/columns")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("data");
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data).toHaveLength(0);
    });

    it("should return 200 with existing columns ordered by position", async () => {
      await Column.create({ name: "Done", position: 2 });
      await Column.create({ name: "To Do", position: 0 });
      await Column.create({ name: "In Progress", position: 1 });

      const res = await request(app)
        .get("/api/columns")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(3);
      expect(res.body.data[0].name).toBe("To Do");
      expect(res.body.data[1].name).toBe("In Progress");
      expect(res.body.data[2].name).toBe("Done");
    });

    it("should return 401 without token", async () => {
      const res = await request(app).get("/api/columns");

      expect(res.status).toBe(401);
    });
  });

  // POST /api/columns
  describe("POST /api/columns", () => {
    it("should create a column and return 201", async () => {
      const res = await request(app)
        .post("/api/columns")
        .set("Authorization", `Bearer ${token}`)
        .send({ name: "To Do" });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("data");
      expect(res.body.data.name).toBe("To Do");
      expect(res.body.data.position).toBe(0);
    });

    it("should insert the column into the database", async () => {
      await request(app)
        .post("/api/columns")
        .set("Authorization", `Bearer ${token}`)
        .send({ name: "In Progress" });

      const column = await Column.findOne({ name: "In Progress" });
      expect(column).not.toBeNull();
      expect(column?.name).toBe("In Progress");
    });

    it("should auto-increment position for each new column", async () => {
      await request(app)
        .post("/api/columns")
        .set("Authorization", `Bearer ${token}`)
        .send({ name: "To Do" });

      const res = await request(app)
        .post("/api/columns")
        .set("Authorization", `Bearer ${token}`)
        .send({ name: "In Progress" });

      expect(res.status).toBe(201);
      expect(res.body.data.position).toBe(1);
    });

    it("should return 400 when name is missing", async () => {
      const res = await request(app)
        .post("/api/columns")
        .set("Authorization", `Bearer ${token}`)
        .send({});

      expect(res.status).toBe(400);
    });

    it("should return 401 without token", async () => {
      const res = await request(app)
        .post("/api/columns")
        .send({ name: "To Do" });

      expect(res.status).toBe(401);
    });
  });
});
