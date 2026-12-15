
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

// GET events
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

// POST event
export const createEventAsync = createAsyncThunk(
  "events/createEvent",
  async (event, { rejectWithValue }) => {
    try {
      return await mockApi.createEvent(event);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
// UPDATE an existing event
export const updateEventAsync = createAsyncThunk(
  "events/updateEvent",
  async (event, { rejectWithValue }) => {
    try {
      return await mockApi.updateEvent(event);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// DELETE event
export const removeEventAsync = createAsyncThunk(
  "events/deleteEvent",
  async (id, { rejectWithValue }) => {
    try {
      return await mockApi.deleteEvent(id);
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

  // Keep old actions available for compatibility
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
      })

      .addCase(createEventAsync.fulfilled, (state, action) => {
        state.events.push(action.payload);
        state.error = null;
      })
      .addCase(updateEventAsync.fulfilled, (state, action) => {
  const index = state.events.findIndex(
    (event) => event.id === action.payload.id
  );

  if (index !== -1) {
    state.events[index] = action.payload;
  }
})
.addCase(updateEventAsync.rejected, (state, action) => {
  state.error = action.payload;
})
      .addCase(createEventAsync.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(removeEventAsync.fulfilled, (state, action) => {
        state.events = state.events.filter(
          (event) => event.id !== action.payload
        );
        state.error = null;
      })
      .addCase(removeEventAsync.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { addEvent, updateEvent, deleteEvent } =
  eventsSlice.actions;

export default eventsSlice.reducer;
