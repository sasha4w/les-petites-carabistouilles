import { DataSource } from "typeorm";
import { AdSchema } from "./AdSchema";
import { UserSchema } from "./UserSchema";

export class DatabaseManager {
  private static instance: DatabaseManager;

  private dataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    logging: true,
    synchronize: true,
    entities: [UserSchema, AdSchema],
  });

  static getInstance() {
    DatabaseManager.instance ??= new DatabaseManager();
    return DatabaseManager.instance;
  }

  async initialize() {
    await this.dataSource.initialize();
  }

  getDataSource() {
    return this.dataSource;
  }
}
