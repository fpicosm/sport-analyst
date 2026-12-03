import { getCategories } from "@/plugins/api/v1/endpoints/sport";
import { useWatcher } from "alova/client";
import { storeToRefs } from "pinia";
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useSportStore } from "../store";

export function useCategories() {
  const store = useSportStore();
  const { sport } = storeToRefs(store);

  const { data: categories, ...request } = useWatcher(
    () => getCategories({ sport: sport.value }),
    [sport],
    {
      immediate: true,
      middleware: (_, next) => (sport.value.id ? next() : []),
      initialData: [],
    },
  );

  const currentRoute = useRoute();

  const category = computed(() =>
    categories.value.find(c => c.slug === currentRoute.params.category),
  );

  return {
    ...request,
    categories,
    category,
  };
}
