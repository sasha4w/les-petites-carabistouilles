import type { Ad } from "../../entities";

export interface IAdRepository {
  create(ad: Ad): Promise<Ad>;
}
