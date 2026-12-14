import { useContext, useMemo } from "react";

import { TripContext } from "../context/TripContext";
import { ACTIONS } from "../context/TripReducer";

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function useTrips() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error("useTrips must be used inside TripProvider");
  }

  const { trips, dispatch } = context;

  const actions = useMemo(
    () => ({
      createTrip({ name, destination, startDate, endDate }) {
        const id = createId();
        dispatch({
          type: ACTIONS.CREATE_TRIP,
          payload: { id, name, destination, startDate, endDate },
        });
        return id;
      },

      deleteTrip(tripId) {
        dispatch({
          type: ACTIONS.DELETE_TRIP,
          payload: { tripId },
        });
      },

      addPlace(
        tripId,
        {
          placeId,
          name,
          category,
          day,
          startTime,
          duration,
          cost = null,
          note = "",
        },
      ) {
        const id = createId();
        dispatch({
          type: ACTIONS.ADD_PLACE,
          payload: {
            tripId,
            stop: {
              id,
              placeId,
              name,
              category,
              day,
              startTime,
              duration,
              cost,
              note,
            },
          },
        });
        return id;
      },

      schedulePlace(tripId, stopId, changes) {
        dispatch({
          type: ACTIONS.SCHEDULE_PLACE,
          payload: { ...changes, tripId, stopId },
        });
      },

      movePlace(tripId, stopId, direction) {
        dispatch({
          type: ACTIONS.MOVE_PLACE,
          payload: { tripId, stopId, direction },
        });
      },

      removePlace(tripId, stopId) {
        dispatch({ type: ACTIONS.REMOVE_PLACE, payload: { tripId, stopId } });
      },
    }),
    [dispatch],
  );

  return {
    trips,
    getTrip: (id) => trips.find((trip) => trip.id === id),
    ...actions,
  };
}
