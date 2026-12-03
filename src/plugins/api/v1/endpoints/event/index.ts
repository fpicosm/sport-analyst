import api from "../../alova";
import { GetEventRequest, GetEventResponse } from "./dtos";

export function getEvent({ id }: GetEventRequest) {
  return api.Get(`event/${id}`, {
    // TODO: cache
    transform(response: GetEventResponse) {
      return response.event;
    },
  });
}
