// store/index.js
import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { OMDB_API_KEY, OMDB_BASE_URL } from "../utils/constants";

// ✅ 1. Fetch Movies (by genre)
export const fetchMovies = createAsyncThunk(
  "netflix/fetchMovies",
  async ({ genre }, thunkAPI) => {
    try {
      const response = await axios.get(
        `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${genre}&type=movie`
      );
      return response.data.Search || [];
    } catch (err) {
      return [];
    }
  }
);

// ✅ 2. Dummy genres (OMDb doesn't provide genres directly)
export const getGenres = createAsyncThunk("netflix/getGenres", async () => {
  return ["Action", "Comedy", "Drama", "Thriller"];
});

// ✅ 3. Dummy liked movies (replace with actual API if needed)
export const getUsersLikedMovies = createAsyncThunk(
  "netflix/getUsersLikedMovies",
  async () => {
    return [];
  }
);

// ✅ 4. Remove movie from liked list
export const removeMovieFromLiked = createAsyncThunk(
  "netflix/removeMovieFromLiked",
  async (movieId) => {
    return movieId; // in real case: await axios.delete(...)
  }
);

const initialState = {
  movies: [],
  likedMovies: [],
  genres: [],
  genresLoaded: false,
};

const netflixSlice = createSlice({
  name: "netflix",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.movies = action.payload;
      })
      .addCase(getGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
        state.genresLoaded = true;
      })
      .addCase(getUsersLikedMovies.fulfilled, (state, action) => {
        state.likedMovies = action.payload;
      })
      .addCase(removeMovieFromLiked.fulfilled, (state, action) => {
        state.likedMovies = state.likedMovies.filter(
          (movie) => movie.id !== action.payload
        );
      });
  },
});

// ✅ 5. Redux Store
export const store = configureStore({
  reducer: {
    netflix: netflixSlice.reducer,
  },
});

export default netflixSlice.reducer;

// ✅ Export all thunks for use in components
// (Already exported above, no need to re-export)
