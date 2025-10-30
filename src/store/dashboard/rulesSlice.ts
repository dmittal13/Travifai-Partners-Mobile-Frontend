import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface PropertyRules {
  coupleRules: string;
  guestRules: string;
  checkInTime: string;
  checkOutTime: string;
  petPolicy: string;
  otherRules: string;
}

const initialState: PropertyRules = {
  coupleRules: '',
  guestRules: '',
  checkInTime: '',
  checkOutTime: '',
  petPolicy: '',
  otherRules: '',
};

const rulesSlice = createSlice({
  name: 'rules',
  initialState,
  reducers: {
    saveRules(state, action: PayloadAction<Partial<PropertyRules>>) {
      return {...state, ...action.payload};
    },
    resetRules() {
      return initialState;
    },
  },
});

export const {saveRules, resetRules} = rulesSlice.actions;
export default rulesSlice.reducer;
