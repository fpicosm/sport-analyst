<script lang="ts" setup>
import { getEvent } from "@/plugins/api/v1/endpoints/event";
import { useWatcher } from "alova/client";
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import TeamTab from "../tabs/TeamTab.vue";

const { id } = defineProps<{ id: number }>();

const { data: event } = useWatcher(() => getEvent({ id }), [() => id], {
  immediate: true,
  middleware: (_, next) => (id ? next() : {}),
  initialData: {},
});

type TabName = "matchup" | "home" | "away";

const tabs = computed<{ label: string; name: TabName }[]>(() => [
  { label: "Matchup", name: "matchup" },
  { label: event.value.homeTeam.name, name: "home" },
  { label: event.value.awayTeam.name, name: "away" },
]);

const currentRoute = useRoute();
const router = useRouter();

const selectedTab = computed<TabName>({
  get: () => (currentRoute.query.tab as TabName) || "matchup",
  set: tab => {
    router.replace({
      query: {
        ...currentRoute.query,
        tab,
      },
    });
  },
});
</script>

<template>
  <template v-if="event.id">
    <QHeader>
      <QToolbar>
        <QToolbarTitle>
          {{
            $t("event.title", {
              home: event.homeTeam.name,
              away: event.awayTeam.name,
            })
          }}
        </QToolbarTitle>
      </QToolbar>

      <QTabs
        v-model="selectedTab"
        dense
        no-caps
        active-bg-color="primary"
        indicator-color="transparent"
        :active-color="$q.dark.isActive ? 'dark' : 'white'"
      >
        <QTab
          v-for="{ label, name } in tabs"
          :key="name"
          :label
          :name
          class="rounded-lg"
        />
      </QTabs>
    </QHeader>

    <QTabPanels v-model="selectedTab">
      <QTabPanel name="home">
        <TeamTab :team="event.homeTeam" :event />
      </QTabPanel>
    </QTabPanels>
  </template>
</template>
