# Trip Planner

A React Native (Expo) mobile app for discovering places to visit and turning them into a day-by-day itinerary. Search for a destination, browse attractions, add places to a trip, schedule each one by day and time, and see the plan with a weather forecast for each day.

> Final Term Project by team Boolean. Built with live third-party APIs, with no database.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Screens and Navigation](#screens-and-navigation)
4. [APIs Used](#apis-used)
5. [Tech Stack](#tech-stack)
6. [Setup Steps](#setup-steps)
7. [Project Structure](#project-structure)
8. [How the Course Requirements Are Met](#how-the-course-requirements-are-met)
9. [Screenshots and Screen Flow](#screenshots-and-screen-flow)
10. [Team Contributions](#team-contributions)
11. [Development Timeline](#development-timeline)
12. [Known Limitations](#known-limitations)
13. [Future Work](#future-work)

---

## Project Overview

Travelers usually use one app to search for attractions, another to check the weather, and a notes app or spreadsheet to build the plan. Trip Planner brings those steps into one place.

**Target users:** travelers and vacation planners, students planning weekend trips, families and groups, and locals exploring their own region (for example, Albertans planning a trip to Banff or Jasper).

All place and weather data is fetched live from public APIs using Axios and async/await. Trips are held in app state while the app is open.

## Features

- Destination search with autosuggest, plus quick-start buttons for Banff, Jasper, and Calgary
- Attractions list with category filters (Nature, Landmarks, Museums, and more) and pull to refresh
- Current weather for the destination
- Place detail with photo and photo credit, address, and description
- Create a trip with a name, destination, and date range
- Delete a trip, with a confirmation prompt
- Add a place to a trip and choose the day, start time, and duration
- Itinerary view with a tab for each day and stops in time order
- Edit or remove a scheduled stop
- Daily weather forecast for each trip day
- Rain suggestion that flags outdoor stops on rainy days
- Warning when two stops overlap
- Estimated cost and a note on each stop, with day and trip totals
- Loading, empty, and error states with retry
- Screen animations, including an airplane loader while places load

## Screens and Navigation

| Screen | Purpose |
| --- | --- |
| Home / Explore | Search a city or pick a quick-start destination |
| Places List | Attractions for a destination, with weather and category chips |
| Place Detail | Full information about one place and an "Add to trip" button |
| My Trips | List of trips, delete a trip, and plan a new one |
| Trip Setup | Form to create a trip with dates |
| Add to Trip (bottom sheet) | Choose trip, day, start time, duration, cost, and note |
| Itinerary | Day tabs, daily weather, budget totals, and the time-ordered stops |

**Navigation:** a bottom tab navigator with two tabs, **Explore** and **My Trips**. Each tab has its own stack navigator.

```
Explore tab:   Home  ->  Places List  ->  Place Detail  ->  Add to Trip (sheet)
My Trips tab:  My Trips  ->  Trip Setup
               My Trips  ->  Itinerary  ->  Edit stop (sheet)
```

## APIs Used

| API | Used for | Key required |
| --- | --- | --- |
| [OpenTripMap](https://opentripmap.io) | Destination lookup, nearby places of interest, autosuggest, and place details | Yes (free) |
| [Open-Meteo](https://open-meteo.com) | Current conditions and daily forecast for a destination | No |
| [Wikimedia Commons](https://commons.wikimedia.org) | Photos of places, with author and licence credit | No |

Notes:

- The OpenTripMap free tier is rate limited (the API reports 10 requests per window in its `X-RateLimit` headers) and has a daily request cap. The app debounces search input and reuses results already loaded in state to stay within it.
- Open-Meteo forecasts cover roughly the next two weeks, so trip days beyond that show "forecast not available yet."
- Photos are matched by location and place name. A place with no matching photo shows a placeholder.

## Tech Stack

- [React Native](https://reactnative.dev) with [Expo](https://expo.dev)
- [React Navigation](https://reactnavigation.org) (bottom tabs and native stack)
- [Axios](https://axios-http.com) for API requests
- React Hooks (`useState`, `useEffect`, `useReducer`, `useContext`) and custom hooks
- `@expo/vector-icons` for icons
- `@react-native-community/datetimepicker` for date and time selection

## Setup Steps

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- npm (included with Node.js)
- The **Expo Go** app on your phone (iOS or Android), or an Android emulator / iOS simulator
- A free OpenTripMap API key (see below)

### 1. Clone the repository

```bash
git clone https://github.com/OkechukwuEbogu/Boolean.git
cd Boolean
```

### 2. Install dependencies

```bash
npm install
```

If you are setting the project up from scratch, install the main packages with:

```bash
npm install axios @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context @react-native-community/datetimepicker
```

### 3. Get an OpenTripMap API key

1. Register for a free key on the [OpenTripMap website](https://opentripmap.io).
2. Copy your key.

### 4. Add your key to the environment file

Copy the example file and paste in your key:

```bash
cp .env.example .env
```

Then edit `.env`:

```
EXPO_PUBLIC_OPENTRIPMAP_API_KEY=your_key_here
```

> `.env` is listed in `.gitignore` and must **not** be committed. Variables that start with `EXPO_PUBLIC_` are included in the app bundle, which is fine for a class project but not for a production secret.

### 5. Start the app

```bash
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `a` for an Android emulator or `i` for an iOS simulator.

### Troubleshooting

- **No places load:** check that the key in `.env` is correct, then restart with `npx expo start -c` to clear the cache.
- **Request limit errors:** wait and try again later, since the free tier has a daily limit.
- **Phone cannot connect:** make sure the phone and computer are on the same Wi-Fi network.

## Project Structure

```
Boolean/
  App.js
  .env                (not committed)
  .env.example
  src/
    api/              (tripMapApi.js, weatherApi.js, imageApi.js)
    components/       (TripCard, StopCard, DayTab, SearchBar, BottomSheet, ...)
    context/          (TripContext.js, TripReducer.js)
    hooks/            (useApiData, usePlaces, useCitySearch, usePlaceImage,
                       useWeather, useDailyForecast, useTrips)
    navigation/       (TabNavigator.js, ExploreStack.js, TripsStack.js)
    screens/          (HomeScreen.js, PlacesScreen.js, PlaceDetailScreen.js,
                       TripsScreen.js, TripSetupScreen.js, ItineraryScreen.js)
    theme/            (colors.js, spacing.js, typography.js)
    utils/            (dates, formatting, schedule, rain, budget, and photo matching)
  assets/
  docs/               (proposal, wireframes)
  README.md
```

## How the Course Requirements Are Met

| Requirement | How it is used |
| --- | --- |
| At least 3 screens | Home, Places List, Place Detail, My Trips, Trip Setup, Itinerary |
| Box model and Flexbox | `StyleSheet` layouts using `flex`, `flexDirection`, `justifyContent`, `alignItems`, `padding`, `margin`, and `position` |
| React Hooks | `useState` for forms and filters, `useEffect` for data fetching, `useReducer` with Context for trips, and custom hooks |
| API integration with Axios | One Axios instance per API, with async/await and try/catch error handling |
| React Navigation | Bottom tabs plus a stack navigator in each tab |
| FlatList | Attractions, trips, and the stops in each itinerary day |
| Icons and images | Expo Vector Icons, place images from the API, and local placeholders |
| Reusable components | `Header`, `SearchBar`, `CategoryChip`, `TripCard`, `DayTab`, `StopCard`, `WeatherChip`, `LoadingView`, `ErrorMessage`, `EmptyState` |
| Custom hook | `useApiData(fetcher)` returns data, loading, error, and refetch |

## Screenshots and Screen Flow

### Wireframes

The wireframes and navigation flow diagram are in the [project proposal](docs/proposal/TripPlanner_Proposal.docx).

### App screenshots

Add screenshots to a `screenshots/` folder and update the file names below.

| Home / Explore | Places List | Place Detail | My Trips |
| --- | --- | --- | --- |
| ![Home](screenshots/home.png) | ![Places List](screenshots/places-list.png) | ![Place Detail](screenshots/place-detail.png) | ![My Trips](screenshots/my-trips.png) |

| Trip Setup | Add to Trip | Itinerary |
| --- | --- | --- |
| ![Trip Setup](screenshots/trip-setup.png) | ![Add to Trip](screenshots/add-to-trip.png) | ![Itinerary](screenshots/itinerary.png) |

## Team Contributions

| Team member | Responsibilities |
| --- | --- |
| Wiranata | Navigation, theme, and base components; trip context and reducer; OpenTripMap client; My Trips, Trip Setup, Add to Trip, and Itinerary; weather and rain suggestion; category filters; overlap warning; budget and notes; README |
| Okechukwu Ebogu | Proposal and project setup; `useApiData` and `usePlaces` hooks; destination search with autosuggest; places list with images and pull to refresh; place detail address; trip deletion; screen animations |

## Development Timeline

The project is due on **December 14, 2026**.

| Week | Dates | Focus |
| --- | --- | --- |
| 1 | Nov 17 to Nov 23 | Proposal, API key, GitHub repo, wireframes, Expo setup, navigation, theme, base components, `useApiData` hook |
| 2 | Nov 24 to Nov 30 | Destination search, attractions list, filters, place detail, trip state, My Trips and Trip Setup screens |
| 3 | Dec 1 to Dec 7 | Add to Trip form, Itinerary screen with edit and remove, daily weather, feature freeze on Dec 7 |
| 4 | Dec 8 to Dec 14 | Error handling, loading states, layout fixes, device testing, screenshots, final README, submission |

## Known Limitations

- **Trips are held in app state only.** There is no database or local storage, so trips are cleared when the app reloads or closes.
- **Forecast range.** Weather is available only for roughly the next two weeks.
- **Place data varies.** Some places have no photo or only a short description, so the app uses placeholders and fallback text.
- **Photos can be unrelated.** A photo taken very close to a place may not actually show it.
- **API limits.** The free OpenTripMap tier has a daily request limit.

## Future Work

- Share itineraries with friends or publish them publicly (requires accounts and a backend)
- Save trips on the device between sessions
- Maps and routing between stops
- Booking links for hotels and activities
- Drag and drop reordering of stops

## Acknowledgements

- Place data from [OpenTripMap](https://opentripmap.io)
- Weather data from [Open-Meteo](https://open-meteo.com)
- Photos from [Wikimedia Commons](https://commons.wikimedia.org), credited on each place page
