import { eventStart } from "@/features/events/utils";
import { endOfDay, startOfDay } from "@/utils/date";
import { date as dateUtils } from "quasar";
import api from "../../alova";
import {
  GetScheduledEventsRequest,
  GetScheduledEventsResponse,
  GetSeasonsRequest,
  GetSeasonsResponse,
  GetTournamentRequest,
  GetTournamentResponse,
} from "./dtos";

export function getSeasons({ tournament }: GetSeasonsRequest) {
  return api.Get(`unique-tournament/${tournament.id}/seasons`, {
    cacheFor: {
      mode: "restore",
      expire: Infinity,
    },

    transform(response: GetSeasonsResponse) {
      return response.seasons;
    },
  });
}

export function getScheduledEvents({
  tournament,
  day,
}: GetScheduledEventsRequest) {
  return api.Get(
    `unique-tournament/${tournament.id}/scheduled-events/${dateUtils.formatDate(day, "YYYY-MM-DD")}`,
    {
      // TODO: cache
      transform(response: GetScheduledEventsResponse) {
        const from = startOfDay(day);
        const to = endOfDay(day);

        return response.events.filter(e => {
          const start = eventStart(e);
          return from <= start && to >= start;
        });
      },
    },
  );
}

export function getTournament({ id }: GetTournamentRequest) {
  return api.Get(`unique-tournament/${id}`, {
    //TODO: cache
    transform(response: GetTournamentResponse) {
      return response.uniqueTournament;
    },
  });
}
