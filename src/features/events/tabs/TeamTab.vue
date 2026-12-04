<script lang="ts" setup>
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { Team } from "@/plugins/api/v1/dtos/globals";
import { getSquads } from "@/plugins/api/v1/endpoints/season";
import { Squad } from "@/plugins/api/v1/endpoints/season/models";
import { useWatcher } from "alova/client";
import { QTableColumn } from "quasar";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { team, event } = defineProps<{
  event: SportEvent;
  team: Team;
}>();

const { data: players } = useWatcher(
  () =>
    getSquads({
      team,
      tournament: event.tournament.uniqueTournament,
      season: event.season,
      type: "regularSeason",
    }),
  [() => event, () => team],
  {
    immediate: true,
    middleware: (_, next) => (event && team ? next() : []),
    initialData: [],
  },
);

const { locale } = useI18n();

const columns = computed<QTableColumn<Squad>[]>(() => [
  {
    name: "name",
    label: "Nombre",
    field: row => row.player.name,
    classes: "full-width",
    align: "left",
  },

  {
    name: "appearances",
    label: "GP",
    field: row => row.statistics.appearances,
  },

  {
    name: "minutes",
    label: "MIN",
    field: row => row.statistics.secondsPlayed,
    align: "center",
    format: seconds => Number.parseInt("" + seconds / 60) + "'",
  },

  {
    name: "points",
    label: "PTS",
    field: row => row.statistics.points,
    align: "center",
  },

  {
    name: "rebounds",
    label: "REB",
    field: row => row.statistics.rebounds,
    align: "center",
  },

  {
    name: "assists",
    label: "AST",
    field: row => row.statistics.assists,
    align: "center",
  },

  {
    name: "three-points",
    label: "3PM",
    field: row => row.statistics.threePointsMade,
    align: "center",
  },

  {
    name: "steals",
    label: "STL",
    field: row => row.statistics.steals,
    align: "center",
  },

  {
    name: "blocks",
    label: "BLK",
    field: row => row.statistics.blocks,
    align: "center",
  },

  {
    name: "minutes-per-game",
    label: "MIN",
    field: row =>
      (row.statistics.secondsPlayed ?? 0) / (row.statistics.appearances || 1),
    format: seconds => Number.parseInt("" + seconds / 60) + "'",
    align: "center",
  },

  {
    name: "points-per-game",
    label: "PTS",
    field: row =>
      (row.statistics.points ?? 0) / (row.statistics.appearances || 1),
    format: (val: number) =>
      val.toLocaleString(locale.value, { maximumFractionDigits: 1 }),
    align: "center",
  },

  {
    name: "rebounds-per-game",
    label: "REB",
    field: row =>
      (row.statistics.rebounds ?? 0) / (row.statistics.appearances || 1),
    format: (val: number) =>
      val.toLocaleString(locale.value, { maximumFractionDigits: 1 }),
    align: "center",
  },

  {
    name: "assists-per-game",
    label: "AST",
    field: row =>
      (row.statistics.assists ?? 0) / (row.statistics.appearances || 1),
    format: (val: number) =>
      val.toLocaleString(locale.value, { maximumFractionDigits: 1 }),
    align: "center",
  },

  {
    name: "three-points-per-game",
    label: "3PM",
    field: row =>
      (row.statistics.threePointsMade ?? 0) / (row.statistics.appearances || 1),
    format: (val: number) =>
      val.toLocaleString(locale.value, { maximumFractionDigits: 1 }),
    align: "center",
  },
]);
</script>

<template>
  {{ team.name }}

  {{ event.id }}

  <QTable
    :rows="players"
    :columns
    :rows-per-page-options="[0]"
    dense
    hide-pagination
  />
</template>
