import { DateInput } from "quasar";
import { SportEvent } from "../../dtos/events";
import { Season, UniqueTournament } from "../../dtos/globals";

export interface GetSeasonsRequest {
  tournament: UniqueTournament;
}

export interface GetSeasonsResponse {
  seasons: Season[];
}

export interface GetScheduledEventsRequest {
  tournament: UniqueTournament;
  day: DateInput;
}

export interface GetScheduledEventsResponse {
  events: SportEvent[];
}

export interface GetTournamentRequest {
  id: number;
}

export interface GetTournamentResponse {
  uniqueTournament: UniqueTournament;
}
