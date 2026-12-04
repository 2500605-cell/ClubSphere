
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

export const fetchEvents = createAsyncThunk(
  "events/fetchEvents",
  async (_, { rejectWithValue }) => {
    try {
      return await mockApi.getEvents();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  events: [],
  loading: false,
  error: null,
  hasLoaded: false,
};

const eventsSlice = createSlice({
  name: "events",
  initialState,

  reducers: {
    addEvent: (state, action) => {
      state.events.push(action.payload);
    },

    updateEvent: (state, action) => {
      const index = state.events.findIndex(
        (event) => event.id === action.payload.id
      );

      if (index !== -1) {
        state.events[index] = action.payload;
      }
    },

    deleteEvent: (state, action) => {
      state.events = state.events.filter(
        (event) => event.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload;
        state.hasLoaded = true;
      })

      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.hasLoaded = true;
      });
  },
});

export const { addEvent, updateEvent, deleteEvent } =
  eventsSlice.actions;

export default eventsSlice.reducer;
