import type { Ad } from "../entities/Ad";

export interface IAdRepository {
  create(ad: Ad): Promise<Ad>;
}
