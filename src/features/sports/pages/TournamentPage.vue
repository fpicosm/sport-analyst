<script lang="ts">
export interface TournamentPageParams {
  sport: string;
  category: string;
  tournament: string;
  season?: string;
}
</script>

<script lang="ts" setup>
import { Season } from "@/models";
import { slug } from "@/utils/string";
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
</script>

<template>
  <QHeader>
    <QSelect v-model="selectedSeason" :options="seasons" option-label="name" />
  </QHeader>

  <QPage padding>
    {{ selectedSeason }}
  </QPage>
</template>
