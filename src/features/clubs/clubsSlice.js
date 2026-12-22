
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { mockApi } from "../../services/mockApi";

// GET all clubs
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

// POST a new club
export const createClub = createAsyncThunk(
  "clubs/createClub",
  async ({ club, user }, { rejectWithValue }) => {
    try {
      return await mockApi.createClub(club, user);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// PUT an existing club
export const editClub = createAsyncThunk(
  "clubs/editClub",
  async ({ club, user }, { rejectWithValue }) => {
    try {
      return await mockApi.updateClub(club, user);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// DELETE a club
export const removeClub = createAsyncThunk(
  "clubs/removeClub",
  async ({ id, user }, { rejectWithValue }) => {
    try {
      return await mockApi.deleteClub(id, user);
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
  reducers: {},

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
      })

      .addCase(createClub.fulfilled, (state, action) => {
        state.clubs.push(action.payload);
        state.error = null;
      })
      .addCase(createClub.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(editClub.fulfilled, (state, action) => {
        const index = state.clubs.findIndex(
          (club) => String(club.id) === String(action.payload.id)
        );
        if (index !== -1) {
          state.clubs[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(editClub.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(removeClub.fulfilled, (state, action) => {
        state.clubs = state.clubs.filter(
          (club) => String(club.id) !== String(action.payload)
        );
        state.error = null;
      })
      .addCase(removeClub.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default clubsSlice.reducer;
