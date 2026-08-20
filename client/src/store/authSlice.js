import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest, setToken } from '../api/client.js';

export const login = createAsyncThunk('auth/login', async (payload) => {
  return apiRequest('/api/auth/login', { method: 'POST', body: payload });
});

export const register = createAsyncThunk('auth/register', async (payload) => {
  return apiRequest('/api/auth/register', { method: 'POST', body: payload });
});

export const fetchMe = createAsyncThunk('auth/me', async () => {
  return apiRequest('/api/auth/me');
});

export const confirmEmail = createAsyncThunk('auth/confirmEmail', async (token) => {
  return apiRequest(`/api/auth/confirm?token=${encodeURIComponent(token)}`);
});

export const resendConfirmation = createAsyncThunk('auth/resendConfirmation', async (email) => {
  return apiRequest('/api/auth/resend-confirmation', { method: 'POST', body: { email } });
});

export const fetchSalesUsers = createAsyncThunk('auth/salesUsers', async () => {
  return apiRequest('/api/auth/sales-users');
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token'),
    salesUsers: [],
    status: 'idle',
    error: null
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      setToken(null);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        setToken(action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null;
        state.token = null;
        setToken(null);
      })
      .addCase(fetchSalesUsers.fulfilled, (state, action) => {
        state.salesUsers = action.payload;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
