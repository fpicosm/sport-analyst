import { routes as favRoutes } from "@/features/favorites/router";
import { routes as sportRoutes } from "@/features/sports/router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/sports",
    children: sportRoutes,
  },

  {
    path: "/favorites",
    children: favRoutes,
  },

  {
    path: "/",
    redirect: "/sports",
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("@/pages/ErrorNotFound.vue"),
  },
];

export default routes;
