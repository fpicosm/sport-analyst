<script lang="ts" setup>
import { Season, UniqueTournament } from "@/plugins/api/v1/dtos/globals";
import { getStandings } from "@/plugins/api/v1/endpoints/season";
import { StandingsType } from "@/plugins/api/v1/endpoints/season/models";
import { useWatcher } from "alova/client";
import { computed, ref } from "vue";

const props = defineProps<{
  tournament: UniqueTournament;
  season: Season;
}>();

const viewMode = ref<StandingsType>("total");

const viewModeOptions = computed<{ label: string; name: StandingsType }[]>(
  () => [
    {
      label: "Home",
      name: "home",
    },

    {
      label: "Away",
      name: "away",
    },

    {
      label: "Total",
      name: "total",
    },
  ],
);

const { data: groups } = useWatcher(
  () => getStandings({ ...props, type: viewMode.value }),
  [() => props, viewMode],
  {
    immediate: true,
    middleware: (_, next) =>
      props.tournament && props.season && viewMode.value ? next() : [],
    initialData: [],
  },
);
</script>

<template>
  <div>
    <!--  -->
    the standigns tab {{ groups }}
  </div>
</template>
