import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface AmenitiesState {
  MANDATORY: Record<string, string>;
  BASIC: Record<string, string>;
  GENERAL: Record<string, string>;
  OUTDOOR: Record<string, string>;
  COMMON_AREAS: Record<string, string>;
  FOOD: Record<string, string>;
  HEALTH: Record<string, string>;
  BUSINESS: Record<string, string>;
  BEAUTY_SPA: Record<string, string>;
}

const initialState: AmenitiesState = {
  MANDATORY: {},
  BASIC: {},
  OUTDOOR: {},
  GENERAL: {},
  COMMON_AREAS: {},
  FOOD: {},
  HEALTH: {},
  BUSINESS: {},
  BEAUTY_SPA: {},
};

const amenitiesSlice = createSlice({
  name: 'amenities',
  initialState,
  reducers: {
    setAmenities(state, action: PayloadAction<Partial<AmenitiesState>>) {
      return {...state, ...action.payload};
    },
    resetAmenities() {
      return initialState;
    },
  },
});

export const {setAmenities, resetAmenities} = amenitiesSlice.actions;
export default amenitiesSlice.reducer;
