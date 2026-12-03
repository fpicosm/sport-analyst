import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { computed, MaybeRefOrGetter, toValue } from "vue";
import { eventStart } from "../utils";

export function useEvent(event: MaybeRefOrGetter<SportEvent>) {
  const eventRef = computed(() => toValue(event));

  const start = computed(() => eventStart(eventRef.value));

  const isLive = computed(() => eventRef.value.status.type === "inprogress");

  return { start, isLive };
}
