import { Category } from "@/plugins/api/v1/dtos/globals";
import { getTournaments } from "@/plugins/api/v1/endpoints/category";
import { useWatcher } from "alova/client";
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useCategories } from "./useCategories";

export function useTournaments() {
  const { category } = useCategories();

  const { data: tournaments, ...request } = useWatcher(
    () => getTournaments({ category: category.value || ({} as Category) }),
    [category],
    {
      immediate: true,
      middleware: (_, next) => (category.value ? next() : []),
      initialData: [],
    },
  );

  const currentRoute = useRoute();

  const tournament = computed(() =>
    tournaments.value.find(t => t.slug === currentRoute.params.tournament),
  );

  return {
    ...request,
    tournaments,
    tournament,
  };
}
