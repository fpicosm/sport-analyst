<script lang="ts">
export interface TournamentPageParams {
  sport: string;
  category: string;
  tournament: string;
  season?: string;
}
</script>

<script lang="ts" setup>
import { Season } from "@/plugins/api/v1/dtos/globals";
import { slug } from "@/utils/string";
import { useQuasar } from "quasar";
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useSeasons } from "../composables/useSeasons";

const { seasons, season } = useSeasons();

const selectedSeason = computed<Season>({
  get: () => season.value || ({ name: "" } as Season),
  set: updateRoute,
});

const router = useRouter();
function updateRoute(season: Season) {
  router.replace({
    params: {
      season: slug(season.name),
    },
  });
}

const $q = useQuasar();
const bgColor = computed(() =>
  $q.dark.isActive ? "bg-dark-page" : "bg-white",
);
</script>

<template>
  <QHeader>
    <div class="q-pa-sm text-xl font-semibold">
      <QSelect
        v-model="selectedSeason"
        :options="seasons"
        option-label="name"
        item-aligned
        class="rounded-lg q-py-xs"
        borderless
        :class="bgColor"
        dense
        hide-dropdown-icon
      />
    </div>
  </QHeader>

  <QPage padding>
    {{ selectedSeason }}
  </QPage>
</template>
