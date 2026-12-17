import type { Ad } from "../../../entities";
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { TypeormUserEntity } from "./TypeormUserEntity";

@Entity({ name: "ads" })
export class TypeormAdEntity extends BaseEntity implements Ad {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "varchar", length: 500 })
  description!: string;

  @Column({ type: "int" })
  price!: number;

  @Column({ type: "varchar" })
  quality!: string;

  @Column({ type: "varchar" })
  place!: string;

  @CreateDateColumn({ type: "timestamp" })
  createdAt!: Date;

  @ManyToOne(() => TypeormUserEntity, (user) => user.ads, {
    nullable: true,
    onDelete: "CASCADE",
  })
  user!: TypeormUserEntity;
}
