import api from "../../alova";
import { GetTournamentsRequest, GetTournamentsResponse } from "./dtos";

export function getTournaments({ category }: GetTournamentsRequest) {
  return api.Get(`category/${category.id}/unique-tournaments`, {
    cacheFor: {
      mode: "restore",
      expire: Infinity,
    },

    transform(response: GetTournamentsResponse) {
      return response.groups.flatMap(g => g.uniqueTournaments);
    },
  });
}
