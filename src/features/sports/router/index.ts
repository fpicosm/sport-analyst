import { RouteRecordRaw } from "vue-router";
import { SportRoutes } from "./constants";

export const routes: RouteRecordRaw[] = [
  {
    path: "",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      {
        name: SportRoutes.INDEX,
        path: "",
        components: {
          aside: () => import("../components/SportsAside.vue"),
        },
      },

      {
        name: SportRoutes.SPORT,
        path: ":sport",
        components: {
          aside: () => import("../components/SportsAside.vue"),
        },
      },

      {
        name: SportRoutes.TOURNAMENT,
        path: ":sport/:category/:tournament/:season?",
        components: {
          aside: () => import("../components/SportsAside.vue"),
          default: () => import("../pages/TournamentPage.vue"),
        },
      },
    ],
  },
];
