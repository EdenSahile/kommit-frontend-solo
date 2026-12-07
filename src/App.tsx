import { QueryClientProvider } from '@tanstack/react-query'

import Home from '@/components/pages/Home/Home'
import { queryClient } from '@/lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Home />
    </QueryClientProvider>
  )
}

export default App
