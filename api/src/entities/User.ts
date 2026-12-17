import { Entity } from "./Entity";

export class User extends Entity {
  id!: number;
  name!: string;
  mail!: string;
  password!: string;
}
