import express from "express";
import { DatabaseManager } from "./infrastructure/typeorm/manager";
import { ExpressAdRouter } from "./infrastructure/express/ExpressAdRouter";

export class Main {
  public async run() {
    const dbManager = DatabaseManager.getInstance();
    await dbManager.initialize();

    const app = express();
    app.use(express.json());

    new ExpressAdRouter(app, dbManager).registerRoutes();

    const port = process.env.PORT ?? 3000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}
