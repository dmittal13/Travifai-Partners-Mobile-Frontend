import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface USPInfoState {
  propertyAge: number;
  historicalEvent: boolean;
  description: string;
  ownerDescription: string;
  nearbyPlaces: string;
}

const initialState: USPInfoState = {
  propertyAge: 0,
  historicalEvent: false,
  description: '',
  ownerDescription: '',
  nearbyPlaces: '',
};

const uspSlice = createSlice({
  name: 'usp',
  initialState,
  reducers: {
    setUspInfo: (state, action: PayloadAction<Partial<USPInfoState>>) => {
      return {...state, ...action.payload};
    },
    resetUspInfo: () => initialState,
  },
});

export const {setUspInfo, resetUspInfo} = uspSlice.actions;
export default uspSlice.reducer;
