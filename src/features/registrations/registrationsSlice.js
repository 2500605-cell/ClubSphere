import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  registrations: [],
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
});

export const {
  setRegistrations,
  addRegistration,
  cancelRegistration,
} = registrationsSlice.actions;

export default registrationsSlice.reducer;