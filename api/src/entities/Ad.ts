import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";
import { Entity as BaseEntity } from "./Entity";

@Entity("ads")
export class Ad extends BaseEntity   {

    @PrimaryGeneratedColumn()
    id!: number

    @Column( { type: "varchar" })
    title!: string;

    @Column({ type: "varchar" , length: 500 })
    description!: string;

    @ManyToOne(() => User, {nullable: false, onDelete: "CASCADE"})
    user!: User;

    @Column({ type: "int" })
    price!: number;

    @Column({ type: "varchar" })
    quality!: string;

    @CreateDateColumn({ type: "timestamp" })
    createdAt!: Date;

    @Column({ type: "varchar" })
    place!: string;
}
