import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface PersonalInfoState {
  fullName: string;
  designation: string;
  internalPhone: string;
  internalEmail: string;
  guestPhone: string;
  guestEmail: string;
}

const initialState: PersonalInfoState = {
  fullName: '',
  designation: '',
  internalPhone: '',
  internalEmail: '',
  guestPhone: '',
  guestEmail: '',
};

const personalInfoSlice = createSlice({
  name: 'personalInfo',
  initialState,
  reducers: {
    setPersonalInfo: (
      state,
      action: PayloadAction<Partial<PersonalInfoState>>,
    ) => {
      return {...state, ...action.payload};
    },
    resetPersonalInfo: () => initialState,
  },
});

export const {setPersonalInfo, resetPersonalInfo} = personalInfoSlice.actions;
export default personalInfoSlice.reducer;
