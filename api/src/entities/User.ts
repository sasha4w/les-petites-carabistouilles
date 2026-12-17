import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Entity as BaseEntity } from "./Entity";

@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  mail!: string;

  @Column({ type: "varchar" })
  password!: string;
}
