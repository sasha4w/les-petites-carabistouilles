import type { Request, Response } from "express";
import { AppDataSource } from "../datasource";
import { Ad } from "../entities/Ad";
import {User} from "../entities/User";

export async function createAd(req: Request, res: Response) {
    const {userId, title, description, price} = req.body ?? {};

    try {
        const user = await AppDataSource.getRepository(User).findOneBy({id: userId});
        if (!user) {
            res.status(404).json({ message: "Utilisateur non trouvé" });
            return;
        }

        const adRepository = AppDataSource.getRepository(Ad);
        const saveAd = await adRepository.save(adRepository.create({
            title,
            description,
            price,
            user,
        }));


        res.status(201).json({
            id: saveAd.id,
            title: saveAd.title,
            description: saveAd.description,
            price: saveAd.price,
            place: saveAd.place,
            createdAt: saveAd.createdAt,
            userId: user.id,
        });
    } catch (error: unknown) {
        console.error("Erreur lors de la création de l'annonce", error);
        res.status(500).json({ message: "Erreur serveur" });
    }

}