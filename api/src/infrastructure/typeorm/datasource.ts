import { DataSource } from "typeorm";
import { TypeormAdEntity } from "./entities/TypeormAdEntity";
import { TypeormUserEntity } from "./entities/TypeormUserEntity";

export const dataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  logging: true,
  synchronize: true,
  entities: [TypeormUserEntity, TypeormAdEntity],
});
