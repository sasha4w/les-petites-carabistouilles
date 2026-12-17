import type { User } from "../../../entities";
import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TypeormAdEntity } from "./TypeormAdEntity";

@Entity()
export class TypeormUserEntity extends BaseEntity implements User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  mail!: string;

  @Column()
  password!: string;

  @OneToMany(() => TypeormAdEntity, (ad) => ad.user, { cascade: true })
  ads!: TypeormAdEntity[];

}
