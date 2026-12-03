<script lang="ts">
import EventListItem from "@/features/events/components/EventListItem.vue";
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { UniqueTournament } from "@/plugins/api/v1/dtos/globals";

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
        <QBadge :label="events.length" />
      </QItemSection>
    </template>

    <QList>
      <EventListItem v-for="event in events" :key="event.id" :event />
    </QList>
  </QExpansionItem>
</template>
