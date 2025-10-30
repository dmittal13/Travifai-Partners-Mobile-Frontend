import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface OnboardingState {
  progress: Record<string, number>;
}

const initialState: OnboardingState = {
  progress: {
    personal: 0,
    property: 0,
    room: 0,
    connectivity: 0,
    usp: 0,
    amenities: 0,
    documents: 0,
    rules: 0,
  },
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    setProgress(
      state,
      action: PayloadAction<{section: string; value: number}>,
    ) {
      const {section, value} = action.payload;
      state.progress[section] = Math.min(100, Math.max(0, value)); // Ensure it's 0–100
    },
    resetOnboarding(state) {
      Object.keys(state.progress).forEach(key => {
        state.progress[key] = 0;
      });
    },
  },
});

export const {setProgress, resetOnboarding} = onboardingSlice.actions;
export default onboardingSlice.reducer;
