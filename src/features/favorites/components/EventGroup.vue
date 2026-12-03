<script lang="ts">
import EventListItem from "@/features/events/components/EventListItem.vue";
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { UniqueTournament } from "@/plugins/api/v1/dtos/globals";
import { FavRoutes } from "../router/constants";

export interface EventGroupProps {
  tournament: UniqueTournament;
  events: SportEvent[];
}
</script>

<script lang="ts" setup>
defineProps<EventGroupProps>();
</script>

<template>
  <QExpansionItem hide-expand-icon>
    <template #header>
      <QItemSection>
        <QItemLabel class="text-lg font-medium">
          {{ tournament.name }}
        </QItemLabel>

        <QItemLabel class="text-xs">
          {{ tournament.category.name }}
          <span class="opacity-50">
            | {{ tournament.category.sport.name }}
          </span>
        </QItemLabel>
      </QItemSection>

      <QItemSection side>
        <QBadge
          :label="events.length"
          class="font-semibold! w-6 flex-center"
          :text-color="$q.dark.isActive ? 'dark' : 'white'"
        />
      </QItemSection>
    </template>

    <QList>
      <EventListItem
        v-for="event in events"
        :key="event.id"
        :event
        :to="{
          name: FavRoutes.EVENT,
          params: { id: event.id },
          query: {
            ...$route.query,
            tab: undefined,
          },
        }"
      />
    </QList>
  </QExpansionItem>
</template>
