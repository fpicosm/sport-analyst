import { createI18n } from "vue-i18n";
import enUS from "./messages/en-US";

const messages = {
  "en-US": enUS,
};

export type MessageLanguages = keyof typeof messages;
export type MessageSchema = (typeof messages)["en-US"];

/* eslint-disable @typescript-eslint/no-empty-object-type */
declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema {}
  export interface DefineDateTimeFormat {}
  export interface DefineNumberFormat {}
}
/* eslint-enable @typescript-eslint/no-empty-object-type */

const i18n = createI18n<{ message: MessageSchema }, MessageLanguages>({
  locale: "en-US",
  legacy: false,
  messages,
});

export default i18n;
