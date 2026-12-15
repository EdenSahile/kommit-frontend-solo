import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router'

import Health from '@/components/pages/Health/Health'
import Home from '@/components/pages/Home/Home'
import SignIn from '@/components/pages/SignIn/SignIn'
import SignUp from '@/components/pages/SignUp/SignUp'
import { Toaster } from '@/components/ui/sonner'
import { queryClient } from '@/lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/health" element={<Health />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App
