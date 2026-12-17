import type { Ad } from "../entities";
import type {
  IAdRepository,
  IRequest,
  IResponse,
  IUserRepository,
  IValidator,
  ValidationResult,
} from "../interfaces";
import { AdRepository } from "../infrastructure/typeorm/AdRepository";
import type { DatabaseManager } from "../infrastructure/typeorm/manager";
import { UserRepository } from "../infrastructure/typeorm/UserRepository";
import { AdValidator } from "../infrastructure/zod/AdValidator";
import { CreateAd } from "../use_cases/Ad";


export class AdController {
  protected adRepository: IAdRepository;
  protected userRepository: IUserRepository;
  protected adValidator: IValidator<unknown, ValidationResult<Ad>>;

  constructor(dbManager: DatabaseManager) {
    this.adRepository = new AdRepository(dbManager);
    this.userRepository = new UserRepository(dbManager);
    this.adValidator = new AdValidator();
  }

  async createAd(req: IRequest): Promise<IResponse> {
    try {
      const createAd = new CreateAd(
        this.adRepository,
        this.userRepository,
        this.adValidator,
      );
      const result = await createAd.execute(req.body);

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
