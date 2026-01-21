/**
 * TEST D’API AVEC JEST + SUPERTEST
 * Objectif : vérifier que les routes / et /users fonctionnent correctement.
 */

import request from "supertest";
import express from "express";
import { db } from "../db.js";

// Création de l’application Express pour les tests
const app = express();
app.use(express.json());

// --- Routes ---
app.get("/", (req, res) => {
  res.send("Bienvenue sur l’API Express + MySQL !");
});

app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json({ message: "Utilisateur ajouté avec succès !" });
  });
});

// --- TESTS ---
describe("Tests de l’API Express + MySQL", () => {
  it("GET / doit renvoyer un message de bienvenue", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Bienvenue sur l’API Express + MySQL !");
  });

  it("GET /users doit renvoyer un tableau d’utilisateurs", async () => {
    const res = await request(app).get("/users");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /users doit ajouter un utilisateur", async () => {
    const newUser = {
      name: "Supertest User",
      email: `test${Date.now()}@exemple.com` // email unique
    };

    const res = await request(app).post("/users").send(newUser);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/succès/i);
  });

  afterAll(() => {
    db.end(); // fermeture propre de MySQL
  });
});
