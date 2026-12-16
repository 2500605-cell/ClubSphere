
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import clubsReducer from "../features/clubs/clubsSlice";
import eventsReducer from "../features/events/eventsSlice";
import registrationsReducer from "../features/registrations/registrationsSlice";

// Load saved application data
const loadSavedState = () => {
  try {
    const savedData = localStorage.getItem("clubsphere-data");

    if (!savedData) return undefined;

    const parsedData = JSON.parse(savedData);

    return {
      auth: parsedData.auth || {
        currentUser: null,
        isAuthenticated: false,
      },

      clubs: {
        clubs: parsedData.clubs || [],
        loading: false,
        error: null,
        hasLoaded:
          parsedData.clubsLoaded ?? Array.isArray(parsedData.clubs),
      },

      events: {
        events: parsedData.events || [],
        loading: false,
        error: null,
        hasLoaded:
          parsedData.eventsLoaded ?? Array.isArray(parsedData.events),
      },

      registrations: {
        registrations: parsedData.registrations || [],
      },
    };
  } catch (error) {
    console.error("Could not load saved data:", error);
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clubs: clubsReducer,
    events: eventsReducer,
    registrations: registrationsReducer,
  },

  preloadedState: loadSavedState(),
});

// Save application data whenever Redux changes
store.subscribe(() => {
  const state = store.getState();

  const dataToSave = {
    auth: state.auth,

    clubs: state.clubs.clubs,
    clubsLoaded: state.clubs.hasLoaded,

    events: state.events.events,
    eventsLoaded: state.events.hasLoaded,

    registrations: state.registrations.registrations,
  };

  try {
    localStorage.setItem(
      "clubsphere-data",
      JSON.stringify(dataToSave)
    );
  } catch (error) {
    console.error("Could not save application data:", error);
  }
});
