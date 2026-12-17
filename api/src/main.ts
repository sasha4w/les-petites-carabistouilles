import express from "express";
import { dataSource } from "./infrastructures/typeorm/datasource";
import { ExpressAdRouter, ExpressUserRouter } from "./infrastructures/express";
export class Main {
  public async run() {
    await dataSource.initialize();

    const app = express();
    app.use(express.json());

    new ExpressAdRouter(app, dataSource.manager).registerRoutes();
    new ExpressUserRouter(app, dataSource.manager).registerRoutes();
    const port = process.env.PORT ?? 3000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}
