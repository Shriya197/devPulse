import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,   // data stays "fresh" for 5 mins
      gcTime: 1000 * 60 * 10,     // cache kept for 10 mins after unused
      retry: 2,                    // retry failed requests twice
      refetchOnWindowFocus: false, // don't refetch when tab regains focus
    },
  },
})