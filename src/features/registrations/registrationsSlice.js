
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

// Load registrations from the fake API
export const fetchRegistrations = createAsyncThunk(
  "registrations/fetchRegistrations",
  async () => {
    return await mockApi.getRegistrations();
  }
);

// Register for an event
export const createRegistrationAsync = createAsyncThunk(
  "registrations/createRegistration",
  async (registration) => {
    return await mockApi.createRegistration(registration);
  }
);

// Cancel an event registration
export const deleteRegistrationAsync = createAsyncThunk(
  "registrations/deleteRegistration",
  async (id) => {
    return await mockApi.deleteRegistration(id);
  }
);

const initialState = {
  registrations: [],
  loading: false,
  error: null,
  hasLoaded: false,
};

const registrationsSlice = createSlice({
  name: "registrations",
  initialState,
  reducers: {
    setRegistrations: (state, action) => {
      state.registrations = action.payload;
    },
    addRegistration: (state, action) => {
      state.registrations.push(action.payload);
    },
    cancelRegistration: (state, action) => {
      state.registrations = state.registrations.filter(
        (registration) => registration.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRegistrations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRegistrations.fulfilled, (state, action) => {
        state.loading = false;
        state.registrations = action.payload;
        state.hasLoaded = true;
      })
      .addCase(fetchRegistrations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createRegistrationAsync.fulfilled, (state, action) => {
        state.registrations.push(action.payload);
        state.error = null;
      })
      .addCase(createRegistrationAsync.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(deleteRegistrationAsync.fulfilled, (state, action) => {
        state.registrations = state.registrations.filter(
          (registration) => registration.id !== action.payload
        );
        state.error = null;
      })
      .addCase(deleteRegistrationAsync.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export const {
  setRegistrations,
  addRegistration,
  cancelRegistration,
} = registrationsSlice.actions;

export default registrationsSlice.reducer;
