import {
  Season,
  StatisticsType,
  Team,
  UniqueTournament,
} from "../dtos/globals";
import { PlayerStatistics } from "./models";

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
