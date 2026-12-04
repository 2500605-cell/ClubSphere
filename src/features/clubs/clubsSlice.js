
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

export const fetchClubs = createAsyncThunk(
  "clubs/fetchClubs",
  async (_, { rejectWithValue }) => {
    try {
      return await mockApi.getClubs();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  clubs: [],
  loading: false,
  error: null,
  hasLoaded: false,
};

const clubsSlice = createSlice({
  name: "clubs",
  initialState,

  reducers: {
    addClub: (state, action) => {
      state.clubs.push(action.payload);
    },

    updateClub: (state, action) => {
      const index = state.clubs.findIndex(
        (club) => club.id === action.payload.id
      );

      if (index !== -1) {
        state.clubs[index] = action.payload;
      }
    },

    deleteClub: (state, action) => {
      state.clubs = state.clubs.filter(
        (club) => club.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchClubs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchClubs.fulfilled, (state, action) => {
        state.loading = false;
        state.clubs = action.payload;
        state.hasLoaded = true;
      })

      .addCase(fetchClubs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.hasLoaded = true;
      });
  },
});

export const { addClub, updateClub, deleteClub } =
  clubsSlice.actions;

export default clubsSlice.reducer;
