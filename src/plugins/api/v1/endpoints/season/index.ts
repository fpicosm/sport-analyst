import api from "../../alova";
import { Player } from "../../dtos/globals";
import {
  GetSquadsRequest,
  GetSquadsResponse,
  GetStandingsRequest,
  GetStandingsResponse,
} from "./dtos";
import { Squad } from "./models";

export function getSquads({
  team,
  tournament,
  season,
  type,
}: GetSquadsRequest) {
  return api.Get(
    `team/${team.id}/unique-tournament/${tournament.id}/season/${season.id}/top-players/${type}`,
    {
      // TODO: cacheFor
      transform({ topPlayers }: GetSquadsResponse): Squad[] {
        const playersMap = new Map(
          Object.values(topPlayers)
            .flatMap(type => type.flatMap(r => r.player))
            .map(p => [p.id, p]),
        );

        const players = Array.from(playersMap.values());

        const appearances = new Map(
          Object.values(topPlayers).flatMap(g =>
            g.map(r => [r.player.id, r.statistics.appearances]),
          ),
        );

        function getPlayerStats(player: Player, key: string) {
          const { statistics } =
            (topPlayers[key] ?? []).find(r => r.player.id === player.id) || {};

          return statistics?.[key] || 0;
        }

        function getStatistics(player: Player): Squad["statistics"] {
          return Object.keys(topPlayers).reduce(
            (acc, key) => ({
              ...acc,
              [key]: getPlayerStats(player, key),
            }),
            { appearances: appearances.get(player.id) || 0 },
          );
        }

        return players.map((player): Squad => ({
          player,
          statistics: getStatistics(player),
        }));
      },
    },
  );
}

export function getStandings({
  tournament,
  season,
  type,
}: GetStandingsRequest) {
  return api.Get(
    `unique-tournament/${tournament.id}/season/${season.id}/standings/${type}`,
    {
      transform(response: GetStandingsResponse) {
        return response.standings;
      },
    },
  );
}
