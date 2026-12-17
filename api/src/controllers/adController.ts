import type { IRequest } from "../interfaces/IRequest";
import type { IResponse } from "../interfaces/IResponse";
import { AdRepository } from "../infrastructure/typeorm/AdRepository";
import type { DatabaseManager } from "../infrastructure/typeorm/manager";
import { UserRepository } from "../infrastructure/typeorm/UserRepository";
import { AdValidator } from "../infrastructure/zod/AdValidator";
import { CreateAd } from "../use_cases/Ad/CreateAd";

export class AdController {
  protected createAdUseCase: CreateAd;

  constructor(dbManager: DatabaseManager) {
    this.createAdUseCase = new CreateAd(
      new AdRepository(dbManager),
      new UserRepository(dbManager),
      new AdValidator(),
    );
  }

  async createAd(req: IRequest): Promise<IResponse> {
    try {
      const result = await this.createAdUseCase.execute(req.body);

      if (!result.success) {
        if (result.reason === "user_not_found") {
          return {
            statusCode: 404,
            body: { message: "Utilisateur non trouvé" },
          };
        }
        return {
          statusCode: 400,
          body: { message: "Invalid request body", errors: result.errors },
        };
      }

      const { ad } = result;
      return {
        statusCode: 201,
        body: {
          id: ad.id,
          title: ad.title,
          description: ad.description,
          price: ad.price,
          place: ad.place,
          createdAt: ad.createdAt,
          userId: ad.user.id,
        },
      };
    } catch (error: unknown) {
      console.error("Erreur lors de la création de l'annonce", error);
      return { statusCode: 500, body: { message: "Erreur serveur" } };
    }
  }
}
