import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  language: 'he',
  fontSize: 15,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {

    toggleLanguage: (state) => {
      state.language = state.language === 'he' ? 'en' : 'he';
    },

    setFontSize: (state, action) => {
      const nextSize = Number(action.payload);
      if (!Number.isNaN(nextSize)) {
        state.fontSize = Math.min(30, Math.max(10, nextSize));
      }
    },

    resetSettings: () => initialState,
  },
});

export const { toggleLanguage, setFontSize, resetSettings } = settingsSlice.actions;

export default settingsSlice.reducer;