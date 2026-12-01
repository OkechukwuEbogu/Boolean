import React, { createContext, useMemo, useReducer } from 'react';

import tripReducer, { initialState } from './TripReducer';

export const TripContext = createContext(null);

export function TripProvider({ children }) {
  const [state, dispatch] = useReducer(tripReducer, initialState);
  const value = useMemo(() => ({ trips: state.trips, dispatch }), [state.trips]);

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}
