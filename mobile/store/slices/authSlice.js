import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "../../services/api";

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  isAuthenticated: false,
};

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "Something went wrong";

export const requestOTPThunk = createAsyncThunk(
  "auth/requestOTP",
  async (email, { rejectWithValue }) => {
    try {
      const response = await api.post("/api/auth/request-otp", { email });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const verifyOTPThunk = createAsyncThunk(
  "auth/verifyOTP",
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await api.post("/api/auth/verify-otp", { email, otp });
      await AsyncStorage.setItem("token", response.data.token);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const logoutAction = createAsyncThunk("auth/logout", async () => {
  await AsyncStorage.clear();
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    restoreSession: (state, action) => {
      state.token = action.payload;
      state.loading = false;
      state.error = null;
      state.isAuthenticated = Boolean(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(requestOTPThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(requestOTPThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(requestOTPThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(verifyOTPThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOTPThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(verifyOTPThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(logoutAction.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.loading = false;
        state.error = null;
        state.isAuthenticated = false;
      });
  },
});

export const { restoreSession } = authSlice.actions;

export default authSlice.reducer;
