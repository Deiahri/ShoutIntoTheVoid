import { configureStore } from "@reduxjs/toolkit";
import FeedSlice from './Feed/FeedSlice';

export const store = configureStore({
  reducer: {
    'Feed': FeedSlice
  }
});

export type ReduxRootState = ReturnType<typeof store.getState>;