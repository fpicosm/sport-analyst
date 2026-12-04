import {
  Season,
  StandingsGroup,
  StatisticsType,
  Team,
  UniqueTournament,
} from "../../dtos/globals";
import { PlayerStatistics, StandingsType } from "./models";

export interface GetSquadsRequest {
  team: Team;
  tournament: UniqueTournament;
  season: Season;
  type: string;
}

export interface GetSquadsResponse {
  topPlayers: Record<string, PlayerStatistics[]>;
  statisticsType: StatisticsType;
}

export interface GetStandingsRequest {
  tournament: UniqueTournament;
  season: Season;
  type: StandingsType;
}

export interface GetStandingsResponse {
  standings: StandingsGroup[];
}
