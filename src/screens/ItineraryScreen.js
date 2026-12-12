import React, { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';

import Screen from '../components/Screen';
import Header from '../components/Header';
import BackLink from '../components/BackLink';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import DayTab from '../components/DayTab';
import StopCard from '../components/StopCard';
import EditStopSheet from '../components/EditStopSheet';
import RainBanner from '../components/RainBanner';
import DayWeather from '../components/DayWeather';
import TripBudget from '../components/TripBudget';
import useDailyForecast from '../hooks/useDailyForecast';
import useTrips from '../hooks/useTrips';
import { getDayStops } from '../context/TripReducer';
import { formatDayMonth, getTripDays } from '../utils/dateHelpers';
import { toDailyForecast } from '../utils/formatters';
import { findOverlappingStops } from '../utils/scheduleChecks';
import { getStopsTotal, getTripTotal } from '../utils/budget';
import { getOutdoorStopIds, isRainy } from '../utils/rainChecks';
import { colors, spacing, typography } from '../theme';

export default function ItineraryScreen({ navigation, route }) {
  const { getTrip } = useTrips();
  const trip = getTrip(route.params?.tripId);
  const [selectedDay, setSelectedDay] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const weather = useDailyForecast(trip?.destination);

  if (!trip) {
    return (
      <Screen>
        <Header />
        <BackLink label="My trips" onPress={() => navigation.goBack()} />
        <EmptyState icon="alert-circle-outline" title="Trip not found" />
      </Screen>
    );
  }

  const days = getTripDays(trip);
  const stops = getDayStops(trip, selectedDay);
  const overlapping = findOverlappingStops(stops);
  const selectedDate = days.find(({ day }) => day === selectedDay)?.date;
  const forecast = toDailyForecast(weather.forecast, selectedDate);
  const rainy = isRainy(forecast);
  const outdoorIds = rainy ? getOutdoorStopIds(stops) : new Set();
  const tripTotal = getTripTotal(trip);
  const editingStop = trip.stops.find((stop) => stop.id === editingId) ?? null;

  const findIndoorPlaces = () =>
    navigation.getParent()?.navigate('ExploreTab', {
      screen: 'Places',
      params: { destination: trip.destination, category: 'museums' },
      initial: false,
    });

  const header = (
    <View>
      <Header />
      <BackLink label="My trips" onPress={() => navigation.goBack()} />
      <Text style={styles.title}>{trip.name}.</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
        contentContainerStyle={styles.tabsContent}
        accessibilityRole="tablist"
      >
        {days.map(({ day, date }) => (
          <DayTab
            key={day}
            day={day}
            date={formatDayMonth(date)}
            selected={day === selectedDay}
            onPress={() => setSelectedDay(day)}
          />
        ))}
      </ScrollView>

      <DayWeather
        forecast={forecast}
        loading={weather.loading}
        error={weather.error}
        onRetry={weather.refetch}
      />

      {rainy && (
        <RainBanner
          rainChance={forecast.rainChance}
          outdoorCount={outdoorIds.size}
          onFindIndoor={findIndoorPlaces}
        />
      )}

      {tripTotal > 0 && <TripBudget tripTotal={tripTotal} dayTotal={getStopsTotal(stops)} />}
    </View>
  );

  const footer = (
    <PrimaryButton
      title="Add a place"
      icon="add"
      style={styles.addButton}
      onPress={() => navigation.getParent()?.navigate('ExploreTab', { screen: 'Home' })}
    />
  );

  return (
    <Screen scroll={false}>
      <EditStopSheet
        visible={!!editingStop}
        trip={trip}
        stop={editingStop}
        onClose={() => setEditingId(null)}
        onSaved={setSelectedDay}
      />
      <FlatList
        data={stops}
        keyExtractor={(stop) => stop.id}
        renderItem={({ item }) => <StopCard stop={item} overlaps={overlapping.has(item.id)} rainRisk={outdoorIds.has(item.id)} onPress={() => setEditingId(item.id)} />}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState
            icon="calendar-outline"
            title="Nothing planned yet"
            message="Add places from Explore to build this day's plan."
          />
        }
        ListFooterComponent={footer}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.title, color: colors.text },
  tabs: { marginTop: spacing.lg, marginBottom: spacing.md, marginHorizontal: -spacing.screen, flexGrow: 0 },
  tabsContent: { paddingHorizontal: spacing.screen },
  addButton: { marginTop: spacing.md },
});
