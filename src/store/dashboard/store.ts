import {configureStore} from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {combineReducers} from 'redux';

import personalInfoReducer from './personalInfoSlice';
import propertyInfoReducer from './propertyInfoSlice';
import roomInfoReducer from './roomInfoSlice';
import connectivityReducer from './connectivitySlice';
import uspReducer from './uspSlice';
import documentsReducer from './documentsSlice';
import rulesReducer from './rulesSlice';
import amenitiesReducer from './amenitiesSlice';
import onboardingReducer from './onboardingSlice';
// Import all other reducers similarly

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [
    'personalInfo',
    'propertyInfo',
    'roomInfo',
    'connectivity',
    'usp',
    'rules',
    'documents',
    'amenities',
    'onboarding',
  ], // Add more as you go
};

const rootReducer = combineReducers({
  personalInfo: personalInfoReducer,
  propertyInfo: propertyInfoReducer,
  roomInfo: roomInfoReducer,
  connectivity: connectivityReducer,
  usp: uspReducer,
  rules: rulesReducer,
  amenities: amenitiesReducer,
  documents: documentsReducer,
  onboarding: onboardingReducer,
  // Add more reducers
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
