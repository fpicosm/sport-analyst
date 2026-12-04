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
import { useRoute, useRouter } from "vue-router";
import { useSeasons } from "../composables/useSeasons";
import { useTournaments } from "../composables/useTournaments";
import StandingsTab from "../tabs/StandingsTab.vue";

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

type TabName = "standings" | "teams";

const currentRoute = useRoute();

const selectedTab = computed<TabName>({
  get: () => (currentRoute.query.tab as TabName) || "standings",
  set: tab => {
    router.replace({
      query: {
        ...currentRoute.query,
        tab,
      },
    });
  },
});

const tabOptions = computed<{ label: string; name: TabName }[]>(() => [
  {
    label: "Standings",
    name: "standings",
  },

  {
    label: "Teams",
    name: "teams",
  },
]);

const { tournament } = useTournaments();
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

  <QTabs v-model="selectedTab">
    <QTab v-for="tab in tabOptions" v-bind="tab" :key="tab.name" />
  </QTabs>

  <QTabPanels v-if="season && tournament" v-model="selectedTab">
    <QTabPanel name="standings">
      <StandingsTab :tournament :season />
    </QTabPanel>
  </QTabPanels>
</template>
