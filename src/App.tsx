import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

import HealthPage from '@/components/pages/Health/HealthPage'
import HomePage from '@/components/pages/Home/HomePage'
import SignInPage from '@/components/pages/SignIn/SignInPage'
import SignUpPage from '@/components/pages/SignUp/SignUpPage'
import { Toaster } from '@/components/ui/sonner'
import { queryClient } from '@/lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/health" element={<HealthPage />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App
