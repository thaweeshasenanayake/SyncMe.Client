import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./BaseAPI";
import { useDispatch, useSelector } from "react-redux";
import { combineSlices } from "@reduxjs/toolkit/react";
import { authSlice } from "./AuthSlice";

const rootReducer = combineSlices(baseApi, authSlice);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: false,
    }).concat([baseApi.middleware]);
  },
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = typeof store;

export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
