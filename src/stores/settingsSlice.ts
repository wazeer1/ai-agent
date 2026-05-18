import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserSettings {
  language: string
  timezone: string
  notificationsEnabled: boolean
  darkMode: boolean
  fontSize: 'small' | 'medium' | 'large'
}

const initialState: UserSettings = {
  language: 'en',
  timezone: 'UTC',
  notificationsEnabled: true,
  darkMode: false,
  fontSize: 'medium',
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<string>) {
      state.language = action.payload
    },
    setTimezone(state, action: PayloadAction<string>) {
      state.timezone = action.payload
    },
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload
    },
    setFontSize(state, action: PayloadAction<'small' | 'medium' | 'large'>) {
      state.fontSize = action.payload
    },
    resetSettings() {
      return initialState
    },
  },
})

export const {
  setLanguage,
  setTimezone,
  setNotificationsEnabled,
  setDarkMode,
  setFontSize,
  resetSettings,
} = settingsSlice.actions

export default settingsSlice.reducer
