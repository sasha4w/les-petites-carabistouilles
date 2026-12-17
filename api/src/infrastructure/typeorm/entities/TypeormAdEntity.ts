import type { Ad } from "../../../entities";
import { BaseEntity, Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TypeormUserEntity } from "./TypeormUserEntity";

@Entity()
export class TypeormAdEntity extends BaseEntity implements Ad {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;
  
  @Column()
  description!: string;
  
  @Column()
  price!: number;
  
  @Column()
  quality!: string;
  
  @Column()
  place!: string;
  
  @Column({ type: "timestamp"})
  createdAt!: Date;
  
  @ManyToOne(() => TypeormUserEntity, (user) => user.ads, { nullable: true, onDelete: "CASCADE" })
  user!: TypeormUserEntity;

}