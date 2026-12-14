export const ACTIONS = {
  CREATE_TRIP: "CREATE_TRIP",
  DELETE_TRIP: "DELETE_TRIP",
  ADD_PLACE: "ADD_PLACE",
  SCHEDULE_PLACE: "SCHEDULE_PLACE",
  MOVE_PLACE: "MOVE_PLACE",
  REMOVE_PLACE: "REMOVE_PLACE",
};

export const initialState = { trips: [] };

// startTime is 24-hour "HH:MM", so string order is time order
export function getDayStops(trip, day) {
  return trip.stops
    .filter((stop) => stop.day === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

function updateStops(state, tripId, update) {
  return {
    ...state,
    trips: state.trips.map((trip) =>
      trip.id === tripId ? { ...trip, stops: update(trip) } : trip,
    ),
  };
}

function moveStop(state, { tripId, stopId, direction }) {
  const trip = state.trips.find((t) => t.id === tripId);
  const stop = trip?.stops.find((s) => s.id === stopId);
  if (!stop) return state;

  const dayStops = getDayStops(trip, stop.day);
  const offset = direction === "up" ? -1 : 1;
  const other = dayStops[dayStops.indexOf(stop) + offset];
  if (!other) return state;

  // Swap array positions too, in case both stops start at the same time
  return updateStops(state, tripId, () =>
    trip.stops.map((s) => {
      if (s === stop) return { ...other, startTime: stop.startTime };
      if (s === other) return { ...stop, startTime: other.startTime };
      return s;
    }),
  );
}

export default function tripReducer(state, action) {
  switch (action.type) {
    case ACTIONS.CREATE_TRIP:
      return {
        ...state,
        trips: [...state.trips, { ...action.payload, stops: [] }],
      };

    case ACTIONS.DELETE_TRIP:
      return {
        ...state,
        trips: state.trips.filter((trip) => trip.id !== action.payload.tripId),
      };

    case ACTIONS.ADD_PLACE: {
      const { tripId, stop } = action.payload;
      return updateStops(state, tripId, (trip) => [...trip.stops, stop]);
    }

    case ACTIONS.SCHEDULE_PLACE: {
      const { tripId, stopId, ...changes } = action.payload;
      return updateStops(state, tripId, (trip) =>
        trip.stops.map((s) => (s.id === stopId ? { ...s, ...changes } : s)),
      );
    }

    case ACTIONS.MOVE_PLACE:
      return moveStop(state, action.payload);

    case ACTIONS.REMOVE_PLACE: {
      const { tripId, stopId } = action.payload;
      return updateStops(state, tripId, (trip) =>
        trip.stops.filter((s) => s.id !== stopId),
      );
    }

    default:
      return state;
  }
}
