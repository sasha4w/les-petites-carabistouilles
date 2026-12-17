import { EntitySchema } from "typeorm";
import { Ad } from "../../entities/Ad";

export const AdSchema = new EntitySchema<Ad>({
  name: "Ad",
  target: Ad,
  tableName: "ads",
  columns: {
    id: { type: Number, primary: true, generated: true },
    title: { type: "varchar" },
    description: { type: "varchar", length: 500 },
    price: { type: "int" },
    quality: { type: "varchar" },
    place: { type: "varchar" },
    createdAt: { type: Date, createDate: true },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      nullable: true,
      onDelete: "CASCADE",
    },
  },
});
