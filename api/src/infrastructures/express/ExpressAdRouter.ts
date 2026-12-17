import type { Express, Request, Response } from "express";
import type { EntityManager } from "typeorm";
import { AdController } from "../../controllers/adController";

export class ExpressAdRouter {
  protected adController: AdController;

  constructor(
    protected app: Express,
    protected dbManager: EntityManager,
  ) {
    this.adController = new AdController(this.dbManager);
  }

  registerRoutes() {
    this.app.post("/ads", async (req: Request, res: Response) => {
      const response = await this.adController.createAd(req);
      res.status(response.statusCode).json(response.body);
    });
  }
}
