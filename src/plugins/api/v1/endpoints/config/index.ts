import api from "../../alova";
import { Sport } from "../../dtos/globals";
import { GetSportsResponse } from "./dtos";

export function getSports() {
  return api.Get("config/country-sport-priorities/country", {
    cacheFor: {
      mode: "restore",
      expire: Infinity,
    },

    transform(response: GetSportsResponse) {
      return response.countrySportPriorities
        .toSorted((a, b) => a.position - b.position)
        .map((c): Sport => c.sport);
    },
  });
}
