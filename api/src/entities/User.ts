import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar" })
  mail: string;

  @Column({ type: "varchar" })
  password: string;

  constructor(name: string, mail: string, password: string) {
    this.name = name;
    this.mail = mail;
    this.password = password;
  }
}
