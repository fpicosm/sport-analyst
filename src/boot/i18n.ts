import { defineBoot } from "#q-app";
import i18n from "@/plugins/i18n";

export default defineBoot(({ app }) => {
  app.use(i18n);
});
