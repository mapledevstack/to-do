import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../../app";
import { Todos } from "./todos.model";

beforeAll(async () => {
  await Todos.deleteMany({})
})

describe("GET /api/v1/todos", () => {
  it("responds with an array of todos", async () => {
    const response = await request(app)
      .get("/api/v1/todos")
      .set("Accept", "application/json")
      .expect("Content-Type", /json/)
      .expect(200)

    expect(Array.isArray(response.body)).toBe(true)
    expect(response.body).toHaveLength(0)
    expect(response.body[0]).toHaveProperty("content", "Test todo")
    expect(response.body[0]).toHaveProperty("done", false)
  })
})
