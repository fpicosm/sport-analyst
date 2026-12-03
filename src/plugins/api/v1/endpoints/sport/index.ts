import { sort } from "@/utils/array";
import api from "../../alova";
import { GetCategoriesRequest, GetCategoriesResponse } from "./dtos";

export function getCategories({ sport }: GetCategoriesRequest) {
  return api.Get(`sport/${sport.slug}/categories`, {
    cacheFor: {
      mode: "restore",
      expire: Infinity,
    },

    transform(response: GetCategoriesResponse) {
      return sort(response.categories, [
        ["priority", "desc"],
        ["name", "asc"],
      ]);
    },
  });
}
