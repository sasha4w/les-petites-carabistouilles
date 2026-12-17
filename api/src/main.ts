import express from "express";
import { dataSource } from "./infrastructure/typeorm/datasource";
import { ExpressAdRouter } from "./infrastructure/express/ExpressAdRouter";

export class Main {
  public async run() {
    await dataSource.initialize();

    const app = express();
    app.use(express.json());

    new ExpressAdRouter(app, dataSource.manager).registerRoutes();

    const port = process.env.PORT ?? 3000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}
