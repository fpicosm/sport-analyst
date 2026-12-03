import { Sport } from "@/plugins/api/v1/dtos/globals";
import { defineStore } from "pinia";

interface State {
  sport: Sport;
  sports: Sport[];
}

export const useSportStore = defineStore("sport", {
  state: (): State => ({
    sports: [],
    sport: { name: "" } as Sport,
  }),
});
