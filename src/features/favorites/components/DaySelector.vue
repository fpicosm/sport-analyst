<script lang="ts" setup>
import { date as dateUtils, QList } from "quasar";
import { computed, onMounted, ref } from "vue";

const selectedDay = defineModel<Date>({ default: () => new Date() });

const OFFSET_ITEMS = 4;

const previousDays = computed(() =>
  Array.from({ length: OFFSET_ITEMS })
    .map((_, index) =>
      dateUtils.subtractFromDate(selectedDay.value, { days: index + 1 }),
    )
    .toReversed(),
);

const nextDays = computed(() =>
  Array.from({ length: OFFSET_ITEMS }).map((_, index) =>
    dateUtils.addToDate(selectedDay.value, { days: index + 1 }),
  ),
);

const dayOptions = computed<Date[]>(() => [
  ...previousDays.value,
  selectedDay.value,
  ...nextDays.value,
]);

const isSelected = computed<(day: Date) => boolean>(() => {
  return day => dateUtils.isSameDate(day, selectedDay.value, "day");
});

const listRef = ref<InstanceType<typeof QList> | null>(null);

function centerScroll() {
  const el = listRef.value?.$el as HTMLElement | undefined;
  if (!el) return;
  el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
}

onMounted(centerScroll);
</script>

<template>
  <QList ref="listRef" class="flex no-wrap overflow-hidden gap-2 q-pa-sm">
    <QItem
      v-for="(day, index) in dayOptions"
      :key="index"
      clickable
      class="border rounded-lg min-w-14 text-center q-px-none"
      :class="$q.dark.isActive ? 'bg-dark' : 'bg-white'"
      :active="isSelected(day)"
      @click="selectedDay = day"
    >
      <QItemSection>
        <QItemLabel>
          {{ dateUtils.formatDate(day, "MMM") }}
        </QItemLabel>
        <QItemLabel class="text-2xl">
          {{ dateUtils.formatDate(day, "DD") }}
        </QItemLabel>
      </QItemSection>
    </QItem>
  </QList>
</template>
