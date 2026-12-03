<script lang="ts" setup>
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { snake } from "@/utils/string";
import { date as dateUtils } from "quasar";
import { RouteLocationRaw } from "vue-router";
import { useEvent } from "../composables/useEvent";

const { event, to } = defineProps<{
  event: SportEvent;
  to: RouteLocationRaw;
}>();

const { start, isLive } = useEvent(event);
</script>

<template>
  <QItem class="no-padding" :v-ripple="!!to" :to>
    <QItemSection side class="no-padding text-xs">
      <div class="flex flex-col flex-center min-w-12">
        <QItemLabel>
          {{ dateUtils.formatDate(start, "H:mm") }}
        </QItemLabel>

        <QItemLabel :class="{ 'text-negative': isLive }">
          {{ $t(`event.status.${snake(event.status.description)}`) }}
        </QItemLabel>
      </div>
    </QItemSection>

    <QItemSection class="text-sm">
      <QItemLabel>
        {{ event.homeTeam.name }}
      </QItemLabel>

      <QItemLabel>
        {{ event.awayTeam.name }}
      </QItemLabel>
    </QItemSection>

    <QItemSection
      side
      class="text-lg font-semibold no-padding"
      :class="$q.dark.isActive ? 'bg-black/20' : 'bg-black/1.5'"
    >
      <div class="flex flex-col flex-center w-14">
        <QItemLabel class="leading-none!">
          {{ event.homeScore.current }}
        </QItemLabel>

        <QItemLabel class="leading-none!">
          {{ event.awayScore.current }}
        </QItemLabel>
      </div>
    </QItemSection>
  </QItem>
</template>
