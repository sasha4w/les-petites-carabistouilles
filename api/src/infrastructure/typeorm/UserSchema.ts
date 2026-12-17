import { EntitySchema } from "typeorm";
import { User } from "../../entities/User";

export const UserSchema = new EntitySchema<User>({
  name: "User",
  target: User,
  tableName: "users",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: "varchar" },
    mail: { type: "varchar" },
    password: { type: "varchar" },
  },
});
