import type { Request, Response } from "express";
import { AppDataSource } from "../datasource";
import { User } from "../entities/User";

export async function createUser(req: Request, res: Response) {
  const { name, mail, password } = req.body ?? {};

  if (!name || !mail || !password) {
    res.status(400).json({ message: "Champs manquants" });
    return;
  }

  try {
    const userRepository = AppDataSource.getRepository(User);
    const user = userRepository.create({
      name,
      mail,
      password,
    });
    const savedUser = await userRepository.save(user);

    res.status(201).json({
      id: savedUser.id,
      nom: savedUser.name,
      mail: savedUser.mail,
    });
  } catch (error: unknown) {
    console.error("Erreur lors de la création de l'utilisateur", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
}
