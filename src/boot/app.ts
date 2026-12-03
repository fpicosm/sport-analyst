import { useSportStore } from "@/features/sports/store";
import { Sport } from "@/plugins/api/v1/dtos/globals";
import { getSports } from "@/plugins/api/v1/endpoints/config";
import { defineBoot } from "@quasar/app-vite";

export default defineBoot(async ({ router }) => {
  const store = useSportStore();

  const sports = await getSports();

  store.$patch({ sports });

  router.beforeEach(to => {
    const slugName = to.params.sport ?? store.sport.slug ?? "football";

    const sport =
      sports.find(s => s.slug === slugName) ||
      sports.at(0) ||
      ({ name: "" } as Sport);

    store.$patch({ sport });
  });
});
