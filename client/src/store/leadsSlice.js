import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../api/client.js';

function queryString(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const fetchLeads = createAsyncThunk('leads/fetchLeads', async (filters) => {
  return apiRequest(`/api/leads${queryString(filters)}`);
});

export const fetchLead = createAsyncThunk('leads/fetchLead', async (id) => {
  return apiRequest(`/api/leads/${id}`);
});

export const saveLead = createAsyncThunk('leads/saveLead', async ({ id, lead }) => {
  if (id) {
    return apiRequest(`/api/leads/${id}`, { method: 'PUT', body: lead });
  }
  return apiRequest('/api/leads', { method: 'POST', body: lead });
});

export const changeLeadStage = createAsyncThunk('leads/changeLeadStage', async ({ id, stage }) => {
  return apiRequest(`/api/leads/${id}/stage`, { method: 'PATCH', body: { stage } });
});

export const deleteLeadById = createAsyncThunk('leads/deleteLead', async (id) => {
  await apiRequest(`/api/leads/${id}`, { method: 'DELETE' });
  return id;
});

export const fetchDashboard = createAsyncThunk('leads/fetchDashboard', async () => {
  return apiRequest('/api/dashboard');
});

const leadsSlice = createSlice({
  name: 'leads',
  initialState: {
    items: [],
    current: null,
    dashboard: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearCurrent(state) {
      state.current = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchLead.fulfilled, (state, action) => {
        state.current = action.payload;
      })
      .addCase(saveLead.fulfilled, (state, action) => {
        const saved = action.payload.lead;
        const index = state.items.findIndex((lead) => lead._id === saved._id);
        if (index >= 0) state.items[index] = saved;
        else state.items.unshift(saved);
        state.current = saved;
      })
      .addCase(changeLeadStage.fulfilled, (state, action) => {
        const updated = action.payload.lead;
        const index = state.items.findIndex((lead) => lead._id === updated._id);
        if (index >= 0) state.items[index] = updated;
      })
      .addCase(deleteLeadById.fulfilled, (state, action) => {
        state.items = state.items.filter((lead) => lead._id !== action.payload);
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.dashboard = action.payload;
      });
  }
});

export const { clearCurrent } = leadsSlice.actions;
export default leadsSlice.reducer;
