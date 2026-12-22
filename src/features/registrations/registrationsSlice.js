
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

// Load registrations according to the logged-in user's role.
export const fetchRegistrations = createAsyncThunk(
  "registrations/fetchRegistrations",
  async (_, { getState }) => {
    const user = getState().auth.currentUser;
    return await mockApi.getRegistrations(user);
  }
);

// Register the logged-in student for an event.
export const createRegistrationAsync = createAsyncThunk(
  "registrations/createRegistration",
  async (registration, { getState }) => {
    const user = getState().auth.currentUser;
    return await mockApi.createRegistration(registration, user);
  }
);

// Cancel the logged-in student's own registration.
export const deleteRegistrationAsync = createAsyncThunk(
  "registrations/deleteRegistration",
  async (id, { getState }) => {
    const user = getState().auth.currentUser;
    return await mockApi.deleteRegistration(id, user);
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
