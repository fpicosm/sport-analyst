import { Category, Sport } from "../../dtos/globals";

export interface GetCategoriesRequest {
  sport: Sport;
}

export interface GetCategoriesResponse {
  categories: Category[];
}
