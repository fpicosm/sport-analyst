<script setup lang="ts">
import { FavRoutes } from "@/features/favorites/router/constants";
import { SportRoutes } from "@/features/sports/router/constants";

//
</script>

<template>
  <QLayout view="lHh Lpr fFf">
    <QDrawer
      show-if-above
      :breakpoint="0"
      :width="Math.min($q.screen.width, 360)"
      class="q-layout__section--marginal"
    >
      <QScrollArea
        class="fit"
        content-style="max-width: 100%"
        content-active-style="max-width: 100%"
      >
        <RouterView name="aside" />
      </QScrollArea>
    </QDrawer>

    <QFooter>
      <QTabs dense no-caps switch-indicator>
        <QRouteTab label="Favorites" :to="{ name: FavRoutes.INDEX }" />
        <QRouteTab label="Sports" :to="{ name: SportRoutes.INDEX }" />
      </QTabs>
    </QFooter>

    <QPageContainer>
      <RouterView />
    </QPageContainer>
  </QLayout>
</template>
