import { RouteRecordRaw } from "vue-router";
import { FavRoutes } from "./constants";

export const routes: RouteRecordRaw[] = [
  {
    path: "",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      {
        name: FavRoutes.INDEX,
        path: "",
        components: {
          aside: () => import("../components/FavsAside.vue"),
        },
      },

      {
        name: FavRoutes.EVENT,
        path: ":id",
        components: {
          aside: () => import("../components/FavsAside.vue"),
          default: () => import("@/features/events/pages/EventPage.vue"),
        },
        props: {
          default: ({ params }) => ({ id: Number(params.id) }),
        },
      },
    ],
  },
];
