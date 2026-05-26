import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Metrics } from "@/types";
import { MOCK_METRICS } from "@/lib/mock-data";

interface MetricsState {
  data: Metrics | null;
  status: "idle" | "loading" | "failed";
}

const initialState: MetricsState = {
  data: null,
  status: "idle",
};

export const fetchMetrics = createAsyncThunk("metrics/fetch", async () => {
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_METRICS;
});

const metricsSlice = createSlice({
  name: "metrics",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMetrics.pending,   (s) => { s.status = "loading"; })
      .addCase(fetchMetrics.fulfilled, (s, { payload }) => {
        s.status = "idle";
        s.data   = payload;
      })
      .addCase(fetchMetrics.rejected,  (s) => { s.status = "failed"; });
  },
});

export default metricsSlice.reducer;
