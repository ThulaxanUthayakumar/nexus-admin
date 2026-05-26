import { configureStore } from "@reduxjs/toolkit";
import authReducer    from "./slices/authSlice";
import usersReducer   from "./slices/usersSlice";
import metricsReducer from "./slices/metricsSlice";
import uiReducer      from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth:    authReducer,
    users:   usersReducer,
    metrics: metricsReducer,
    ui:      uiReducer,
  },
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
