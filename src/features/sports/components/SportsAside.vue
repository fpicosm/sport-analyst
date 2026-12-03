<script lang="ts" setup>
import { useFavorites } from "@/features/favorites/composables/useFavorites";
import {
  Category,
  Sport,
  UniqueTournament,
} from "@/plugins/api/v1/dtos/globals";
import { getTournament } from "@/plugins/api/v1/endpoints/unique-tournament";
import { mdiChevronDown } from "@quasar/extras/mdi-v7";
import { useQuasar } from "quasar";
import { computed, ref, watchEffect } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCategories } from "../composables/useCategories";
import { SportRoutes } from "../router/constants";
import { useSportStore } from "../store";
import CategoryListItem from "./CategoryListItem.vue";

const store = useSportStore();

const selectedSport = computed({
  get: () => store.sport,
  set: updateSport,
});

const router = useRouter();
function updateSport(sport: Sport) {
  router.replace({
    name: SportRoutes.SPORT,
    params: { sport: sport.slug },
  });
}

const { categories } = useCategories();

const $q = useQuasar();

const bgColor = computed(() =>
  $q.dark.isActive ? "bg-dark-page" : "bg-white",
);

const currentRoute = useRoute();

type ViewMode = "all" | "favorites";

const viewMode = ref<ViewMode>((currentRoute.query.view as ViewMode) || "all");
//   set: mode =>
//     router.replace({
//       name: SportRoutes.SPORT,
//       params: { sport: store.sport.slug },
//       query: { view: mode },
//     }),
// });

const viewModes = computed<{ label: string; name: ViewMode }[]>(() => [
  {
    label: "All",
    name: "all",
  },
  {
    label: "Favorites",
    name: "favorites",
  },
]);

const { favorites } = useFavorites<UniqueTournament>("tournament");

const visibleCategories = ref<Category[]>([]);

watchEffect(async () => {
  if (viewMode.value === "all") {
    return (visibleCategories.value = categories.value);
  }

  const promises = favorites.value.map(getTournament);

  const values = await Promise.allSettled(promises).then(results =>
    results
      .filter(r => r.status === "fulfilled")
      .map(r => r.value)
      .map(t => t.category)
      .filter(c => c.sport.id === selectedSport.value.id),
  );

  visibleCategories.value = Array.from(
    new Map(values.map(v => [v.id, v])).values(),
  );
});
</script>

<template>
  <div class="q-pa-sm text-xl font-semibold">
    <QSelect
      v-model="selectedSport"
      :options="store.sports"
      option-label="name"
      borderless
      item-aligned
      class="rounded-lg q-py-xs"
      :class="bgColor"
      dense
      :dropdown-icon="mdiChevronDown"
    />
  </div>

  <QTabs
    v-model="viewMode"
    :class="bgColor"
    dense
    no-caps
    active-bg-color="primary"
    indicator-color="transparent"
    :active-color="$q.dark.isActive ? 'dark' : 'white'"
  >
    <QTab v-for="{ label, name } in viewModes" :key="name" :name :label />
  </QTabs>

  <QList class="flex flex-col gap-2 q-pa-sm">
    <CategoryListItem
      v-for="category in visibleCategories"
      :class="bgColor"
      class="col rounded-lg overflow-hidden"
      :key="category.id"
      :category
      :opened="category.slug === $route.params.category"
    />
  </QList>
</template>
