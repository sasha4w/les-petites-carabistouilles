import "reflect-metadata";
import { Main } from "./main";

new Main().run().catch((error: unknown) => {
  console.error("Erreur au démarrage", error);
  process.exit(1);
});
