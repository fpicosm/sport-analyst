import { SportEvent } from "../../dtos/events";

export interface GetEventRequest {
  id: number;
}

export interface GetEventResponse {
  event: SportEvent;
}
