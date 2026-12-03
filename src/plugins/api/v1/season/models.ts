import { Player, StatisticsType, Team } from "../dtos/globals";

export interface PlayerStatistics<K extends string = string> {
  player: Player;
  team: Team;
  playedEnough: boolean;
  statistics: Statistics<K>;
}

export type Statistics<K extends string> = {
  id: number;
  type: string;
  appearances: number;
  statisticsType: StatisticsType;
} & {
  [T in K]: number;
};

export interface Squad {
  player: Player;
  statistics: Record<string, number> & {
    appearances: number;
  };
}
