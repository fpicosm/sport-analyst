import { Category, UniqueTournament } from "../../dtos/globals";

export interface GetTournamentsRequest {
  category: Category;
}

export interface GetTournamentsResponse {
  groups: {
    uniqueTournaments: UniqueTournament[];
  }[];
}
