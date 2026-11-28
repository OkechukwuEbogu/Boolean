import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ExploreStack from './ExploreStack';
import TripsStack from './TripsStack';
import { colors, fonts } from '../theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  ExploreTab: { focused: 'compass', unfocused: 'compass-outline' },
  TripsTab: { focused: 'map', unfocused: 'map-outline' },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Each screen draws its own Header component, so the tab header is hidden.
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 13 },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name];
          const name = focused ? icons.focused : icons.unfocused;
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="ExploreTab" component={ExploreStack} options={{ title: 'Explore' }} />
      <Tab.Screen name="TripsTab" component={TripsStack} options={{ title: 'My trips' }} />
    </Tab.Navigator>
  );
}
