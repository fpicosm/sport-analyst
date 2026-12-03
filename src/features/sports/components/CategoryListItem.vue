<script lang="ts" setup>
import { Category } from "@/plugins/api/v1/dtos/globals";
import { getTournaments } from "@/plugins/api/v1/endpoints/category";
import { useWatcher } from "alova/client";
import TournamentListItem from "./TournamentListItem.vue";

const { category } = defineProps<{ category: Category }>();

const isOpened = defineModel<boolean>("opened", { default: false });

const { data: tournaments } = useWatcher(
  () => getTournaments({ category }),
  [isOpened],
  {
    immediate: true,
    middleware: (_, next) => (isOpened.value ? next() : []),
    initialData: [],
  },
);
</script>

<template>
  <QExpansionItem
    :label="category.name"
    v-model="isOpened"
    header-class="text-lg font-medium"
  >
    <QList dense>
      <TournamentListItem
        v-for="tournament in tournaments"
        :key="tournament.id"
        :tournament
      />
    </QList>
  </QExpansionItem>
</template>
