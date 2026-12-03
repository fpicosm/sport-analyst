import { UniqueTournament } from "@/plugins/api/v1/dtos/globals";
import { getSeasons } from "@/plugins/api/v1/endpoints/unique-tournament";
import { slug } from "@/utils/string";
import { useWatcher } from "alova/client";
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useTournaments } from "./useTournaments";

export function useSeasons() {
  const { tournament } = useTournaments();

  const { data: seasons, ...request } = useWatcher(
    () =>
      getSeasons({
        tournament: tournament.value || ({} as UniqueTournament),
      }),
    [tournament],
    {
      immediate: true,
      middleware: (_, next) => (tournament.value ? next() : []),
      initialData: [],
    },
  );

  const currentRoute = useRoute();

  const season = computed(
    () =>
      seasons.value.find(s => slug(s.name) === currentRoute.params.season) ||
      seasons.value.at(0),
  );

  return {
    ...request,
    seasons,
    season,
  };
}
