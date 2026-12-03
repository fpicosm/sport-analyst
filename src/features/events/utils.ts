import { SportEvent } from "@/plugins/api/v1/dtos/events";

export function eventStart(event: SportEvent) {
  return new Date(event.startTimestamp * 1000);
}
