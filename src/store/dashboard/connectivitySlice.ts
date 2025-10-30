import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface ConnectivityInfoState {
  workCM: boolean;
  channelManager: string;
  workTA: boolean;
  travelAgency: string;
  travelAgencyContact : string;
}

const initialState: ConnectivityInfoState = {
  workCM: true,
  channelManager: '',
  workTA: true,
  travelAgency: '',
  travelAgencyContact : '',
};

const connectivitySlice = createSlice({
  name: 'connectivity',
  initialState,
  reducers: {
    saveConnectivity(
      state,
      action: PayloadAction<Partial<ConnectivityInfoState>>,
    ) {
      return {...state, ...action.payload};
    },
    resetConnectivity() {
      return initialState;
    },
  },
});

export const {saveConnectivity, resetConnectivity} = connectivitySlice.actions;
export default connectivitySlice.reducer;
