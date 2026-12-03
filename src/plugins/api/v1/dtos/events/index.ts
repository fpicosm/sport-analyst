import { Season, Team, Tournament, Venue } from "../globals";
import { WinnerCode } from "./types";

export interface SportEvent {
  id: number;
  customId: string;
  slug: string;
  tournament: Tournament;
  season: Season;
  startTimestamp: number;
  status: EventStatus;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: EventTeamScore;
  awayScore: EventTeamScore;
  winnerCode: WinnerCode;
  venue: Venue;
  time: EventTime;
  changes: EventChanges;
  hasGlobalHighlights: boolean;
  hasEventPlayerStatistics: boolean;
  crowdsourcingDataDisplayEnabled: boolean;
  periods: EventPeriods;
  finalResultOnly: boolean;
  feedLocked: boolean;
  isEditor: boolean;
  homeTeamSeasonHistoricalForm: EventTeamRecentForm;
  awayTeamSeasonHistoricalForm: EventTeamRecentForm;
  eventFilters: EventFilters;
}

export interface EventStatus {
  code: number;
  description: string;
  type: string;
}

export type EventTeamScore = Partial<Record<EventPeriodName, number>> & {
  display?: number;
  normaltime?: number;
  overtime?: number;
};

export type EventTime = Record<string, number | boolean>;

export interface EventChanges {
  changes: string[];
  changeTimestamp: number;
}

export type EventPeriodName =
  | "current"
  | "period1"
  | "period2"
  | "period3"
  | "period4"
  | "overtime";

export type EventPeriods = Record<EventPeriodName, string>;

export interface EventFilters {
  category: string[];
  level: string[];
  gender: string[];
}

export interface EventTeamRecentForm {
  wins: number;
  losses: number;
}
