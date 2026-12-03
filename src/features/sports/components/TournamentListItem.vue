<script lang="ts" setup>
import { useFavorites } from "@/features/favorites/composables/useFavorites";
import { UniqueTournament } from "@/plugins/api/v1/dtos/globals";
import { mdiStar, mdiStarOutline } from "@quasar/extras/mdi-v7";
import { computed } from "vue";
import { TournamentPageParams } from "../pages/TournamentPage.vue";
import { SportRoutes } from "../router/constants";

const { tournament } = defineProps<{ tournament: UniqueTournament }>();

const { isFavorite, toggleFavorite } = useFavorites("tournament");

const params = computed<TournamentPageParams>(() => ({
  sport: tournament.category.sport.slug,
  category: tournament.category.slug,
  tournament: tournament.slug,
}));
</script>

<template>
  <QItem v-ripple :to="{ name: SportRoutes.TOURNAMENT, params }">
    <QItemSection>
      <QItemLabel :lines="1" class="text-sm">
        {{ tournament.name }}
      </QItemLabel>
    </QItemSection>

    <QItemSection side>
      <QBtn
        aria-label="Toggle favorite"
        class="q-my-xs"
        :icon="isFavorite(tournament) ? mdiStar : mdiStarOutline"
        dense
        round
        flat
        size="sm"
        @click.prevent="toggleFavorite(tournament)"
      />
    </QItemSection>
  </QItem>
</template>
