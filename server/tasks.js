import request from "supertest";
import app from "../app.js";

describe("Tests de l’API Express + MySQL", () => {

  test("GET / doit renvoyer un message de bienvenue", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  test("GET /api/tasks doit renvoyer un tableau de tâches", async () => {
    const res = await request(app).get("/api/tasks");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /api/tasks doit ajouter une tâche", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({
        title: "Tâche test Jest",
        user_id: 1
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id");
  });

});
