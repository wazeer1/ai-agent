import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { ReactNode } from 'react'
import { useMedia } from 'react-use'
import { type RootState } from '@/app/store'
import { setTheme, updateSystemTheme } from '@/stores/themeSlice'

interface ThemeProviderProps {
children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
const dispatch = useDispatch()
const mode = useSelector((state: RootState) => state.theme.mode)
const systemPrefersDark = useMedia('(prefers-color-scheme: dark)', false)

// Synchronize system theme to store
useEffect(() => {
dispatch(updateSystemTheme(systemPrefersDark ? 'dark' : 'light'))
}, [systemPrefersDark, dispatch])

// Apply theme class to document root and meta tag
useEffect(() => {
const root = document.documentElement
const metaThemeColor = document.querySelector('meta[name="theme-color"]')
const applyTheme = (themeMode: 'light' | 'dark' | 'system') => {
    let effectiveTheme = themeMode
    if (themeMode === 'system') {
      effectiveTheme = systemPrefersDark ? 'dark' : 'light'
    }
  
    root.classList.remove('light', 'dark')
    root.classList.add(effectiveTheme)
  
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        effectiveTheme === 'dark' ? '#1a202c' : '#ffffff',
      )
    }
  }
  
  applyTheme(mode)
  // Store mode persistently
  localStorage.setItem('theme', mode)
}, [mode, systemPrefersDark])

return <>{children}</>
}