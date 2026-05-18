import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { router } from '@/app/router'
import { store } from '@/app/store'
import { ThemeProvider } from '@/components/theme/ThemeProvide'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/lib/i18n'
import '../src/styles/globals.css'

const queryClient = new QueryClient()

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <RouterProvider router={router} />
            <Toaster position="top-right" />
          </ThemeProvider>
        </I18nextProvider>
      </QueryClientProvider>
    </Provider>
  )
}

export default App
