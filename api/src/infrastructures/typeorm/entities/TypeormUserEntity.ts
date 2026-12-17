import type { User } from "../../../entities";
import {
  BaseEntity,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TypeormAdEntity } from "./TypeormAdEntity";

@Entity({ name: "users" })
export class TypeormUserEntity extends BaseEntity implements User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  mail!: string;

  @Column({ type: "varchar" })
  password!: string;

  @OneToMany(() => TypeormAdEntity, (ad) => ad.user, { cascade: true })
  ads!: TypeormAdEntity[];
}
