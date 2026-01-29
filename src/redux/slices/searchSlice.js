import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSongs = createAsyncThunk(
  "search/fetchSongs",
  async ({ artist, track }, thunkAPI) => {
    try {
      const encodedArtist = encodeURIComponent(artist);
      const encodedTrack = encodeURIComponent(track);

      const response = await fetch(
        `/api/v1/json/523532/searchtrack.php?s=${encodedArtist}&t=${encodedTrack}`
      );

      if (!response.ok) {
        throw new Error("Error al obtener canciones");
      }

      const data = await response.json();
      return data.track || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  results: [],
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    resetResults: (state) => {
      state.results = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ocurrió un error";
      });
  },
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;