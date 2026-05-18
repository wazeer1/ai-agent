import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format date to readable string
export function formatDate(date: string | Date) {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

// Capitalize first letter
export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Delay helper
export function delay(ms: number) {
  return new Promise(res => setTimeout(res, ms))
}
