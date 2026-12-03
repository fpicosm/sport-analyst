<script lang="ts" setup>
import { SportEvent } from "@/plugins/api/v1/dtos/events";

defineProps<{ event: SportEvent }>();
</script>

<template>
  <QItem clickable>
    <QItemSection class="text-sm">
      <QItemLabel>
        {{ event.homeTeam.name }}
      </QItemLabel>

      <QItemLabel>
        {{ event.awayTeam.name }}
      </QItemLabel>
    </QItemSection>
  </QItem>
</template>
