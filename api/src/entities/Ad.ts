import { User } from "./User";
import { Entity as BaseEntity } from "./Entity";

export class Ad extends BaseEntity {
  id!: number;
  title!: string;
  description!: string;
  price!: number;
  quality!: string;
  place!: string;
  createdAt!: Date;
  user!: User;
}
