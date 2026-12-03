<script lang="ts" setup>
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { UniqueTournament } from "@/plugins/api/v1/dtos/globals";
import { getScheduledEvents } from "@/plugins/api/v1/endpoints/unique-tournament";
import { date as dateUtils, useQuasar } from "quasar";
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useFavorites } from "../composables/useFavorites";
import { FavRoutes } from "../router/constants";
import DaySelector from "./DaySelector.vue";
import EventGroup, { EventGroupProps } from "./EventGroup.vue";

const currentRoute = useRoute();

const selectedDay = computed<Date>({
  get: () => {
    const day = String(currentRoute.query.day);
    return day && dateUtils.isValid(day) ? new Date(day) : new Date();
  },

  set: updateRoute,
});

const router = useRouter();

function updateRoute(day: Date) {
  return router.replace({
    name: FavRoutes.INDEX,
    query: {
      day: dateUtils.formatDate(day, "YYYY-MM-DD"),
    },
  });
}

const events = ref<SportEvent[]>([]);
const { favorites } = useFavorites<UniqueTournament>("tournament");
const dayString = computed(() =>
  dateUtils.formatDate(selectedDay.value, "YYYY-MM-DD"),
);

watch(
  dayString,
  async day => {
    const promises = favorites.value.map(tournament =>
      getScheduledEvents({ tournament, day }),
    );

    events.value = await Promise.allSettled(promises)
      .then(results => results.filter(r => r.status === "fulfilled"))
      .then(results => results.flatMap(r => r.value));
  },
  { immediate: true },
);

const eventGroups = computed<EventGroupProps[]>(() => {
  const tournaments = Array.from(
    new Map(
      events.value.map(e => e.tournament.uniqueTournament).map(t => [t.id, t]),
    ).values(),
  );

  return tournaments.map(tournament => ({
    tournament,
    events: events.value.filter(
      e => e.tournament.uniqueTournament.id === tournament.id,
    ),
  }));
});

const $q = useQuasar();
const bgColor = computed(() =>
  $q.dark.isActive ? "bg-dark-page" : "bg-white",
);
</script>

<template>
  <DaySelector v-model="selectedDay" />

  <QList class="flex flex-col gap-2 q-pa-sm">
    <EventGroup
      v-for="(props, index) in eventGroups"
      :key="index"
      v-bind="props"
      :class="bgColor"
      class="rounded-lg overflow-hidden"
    />
  </QList>
</template>
