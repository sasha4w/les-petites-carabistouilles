import type { Express, Request, Response } from "express";
import type { EntityManager } from "typeorm";
import { UserController } from "../../controllers/userController";

export class ExpressUserRouter {
  protected userController: UserController;

  constructor(
    protected app: Express,
    protected dbManager: EntityManager,
  ) {
    this.userController = new UserController(this.dbManager);
  }

  registerRoutes() {
    this.app.post("/users", async (req: Request, res: Response) => {
      const response = await this.userController.createUser(req);
      res.status(response.statusCode).json(response.body);
    });
  }
}
