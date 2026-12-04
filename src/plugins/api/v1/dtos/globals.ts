export interface Sport {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  sport: Sport;
  priority: number;
  flag: string;
  alpha2?: string;
  fieldTranslations?: FieldTranslations;
}

export interface FieldTranslations {
  nameTranslation: Record<string, string>;
  shortNameTranslation: Record<string, string>;
}

export interface UniqueTournament {
  id: number;
  name: string;
  slug: string;
  primaryColorHex?: string;
  secondaryColorHex?: string;
  category: Category;
  userCount: number;
  liveActivityEnabled: boolean;
  displayInverseHomeAwayTeams: boolean;
  fieldTranslations?: FieldTranslations;
}

export interface Season {
  id: number;
  name: string;
  year: string;
  editor: boolean;
}

export interface Tournament {
  id: number;
  name: string;
  slug: string;
  category: Category;
  uniqueTournament: UniqueTournament;
  priority: number;
  isGroup: boolean;
  isLive: boolean;
  fieldTranslations: FieldTranslations;
}

export interface Country {
  name?: string;
  slug?: string;
  alpha2?: string;
  alpha3?: string;
}

export interface City {
  id: number;
  name: string;
  state?: string;
  country: Country;
}

export interface Venue {
  id: number;
  name: string;
  slug: string;
  capacity: number;
  city: City;
  country: Country;
  venueCoordinates: GeoCoordinates;
  hidden: boolean;
  fieldTranslations: FieldTranslations;
  stadium: {
    name: string;
    capacity: number;
  };
}

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface Team {
  id: number;
  sport: Sport;
  name: string;
  slug: string;
  shortName: string;
  nameCode: string;
  gender: string;
  type: number;
  national: boolean;
  userCount: number;
  disabled: boolean;
  country?: Country;
  subTeams?: any[];
  teamColors: {
    primary: string;
    secondary: string;
    text: string;
  };
  fieldTranslations: FieldTranslations;
}

export interface StatisticsType {
  sportSlug: string;
  statisticsType: string;
}

export interface Player {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  gender: string;
  position: string;
  userCount: number;
  fieldTranslations: FieldTranslations;
}

export interface StandingsGroup {
  id: number;
  type: string;
  tournament: Tournament;
  bucket: string;
  name: string;
  descriptions: any[];
  tieBreakingRule: TieBreakingRule;
  rows: StandingsRow[];
  updatedAtTimestamp: number;
}

export interface TieBreakingRule {
  id: number;
  text: string;
}

export interface StandingsRow {
  id: number;
  team: Team;
  descriptions: any[];
  promotion?: StandingsPromotion;
  position: number;
  matches: number;
  wins: number;
  losses: number;
  draws: number;
  scoresFor: number;
  scoresAgainst: number;
  scoreDiffFormatted: string;
  percentage: number;
  gamesBehind: number;
  streak: number;
}

export interface StandingsPromotion {
  id: number;
  text: string;
}
