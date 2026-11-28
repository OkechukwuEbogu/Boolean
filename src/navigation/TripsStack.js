import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TripsScreen from '../screens/TripsScreen';
import TripSetupScreen from '../screens/TripSetupScreen';
import ItineraryScreen from '../screens/ItineraryScreen';

const Stack = createNativeStackNavigator();

export default function TripsStack() {
  return (
    <Stack.Navigator initialRouteName="Trips" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Trips" component={TripsScreen} options={{ title: 'My Trips' }} />
      <Stack.Screen name="TripSetup" component={TripSetupScreen} options={{ title: 'New Trip' }} />
      <Stack.Screen name="Itinerary" component={ItineraryScreen} options={{ title: 'Itinerary' }} />
    </Stack.Navigator>
  );
}
