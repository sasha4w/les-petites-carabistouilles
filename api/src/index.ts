import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./datasource";
import { createUser } from "./controllers/userController";

import {createAd} from "./controllers/adController";
import { validateAd } from "./use_cases/ValidateAd";
import { AddAdSchema } from "./use_cases/CreateAd";


const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Hello world" });
});

app.post("/users", createUser);
app.post("/ads", validateAd(AddAdSchema), createAd);

AppDataSource.initialize()
  .then(() => {
    console.log("Base de données connectée");
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erreur de connexion à la base", error);
    process.exit(1);
  });
