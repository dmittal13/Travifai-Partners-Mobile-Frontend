// src/store/dashboard/hotelierSlice.ts
import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface Address {
  line1: string;
  line2: string;
  pincode: string;
  country: string;
  state: string;
  city: string;
}

export interface PropertyInfoState {
  hotelName: string;
  address: Address;
  propertyType: string;
  relationship: string;
  isOnLease: boolean;
  inventoryCount: string;
  registerOnOTAs: boolean;
  commissionRate: string;
  agreeToTerms: boolean;
  videos : string[];
}

const initialState: PropertyInfoState = {
  hotelName: '',
  address: {
    line1: '',
    line2: '',
    pincode: '',
    country: '',
    state: '',
    city: '',
  },
  propertyType: '',
  relationship: '',
  isOnLease: false,
  inventoryCount: '',
  registerOnOTAs: false,
  commissionRate: '',
  agreeToTerms: true,
  videos : [],
};

const propertyInfoSlice = createSlice({
  name: 'propertyInfo',
  initialState,
  reducers: {
    setPropertyInfo: (
      state,
      action: PayloadAction<Partial<PropertyInfoState>>,
    ) => {
      return {...state, ...action.payload};
    },
    resetPropertyInfo: () => initialState,
  },
});

export const {setPropertyInfo, resetPropertyInfo} = propertyInfoSlice.actions;
export default propertyInfoSlice.reducer;
