import { Sport } from "../../dtos/globals";

export interface GetSportsResponse {
  countrySportPriorities: {
    id: number;
    position: number;
    sport: Sport;
  }[];
}
