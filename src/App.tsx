// src/App.tsx
import { RouterProvider } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthInitializer } from './components/auth/AuthInitializer';
import { ThemeProvider } from './lib/theme-context';
import { router } from './routes';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// Create a client for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      retry: 1,
    },
  },
});

function App() {
  return (
    <ThemeProvider>
      <AuthInitializer>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </AuthInitializer>
    </ThemeProvider>
  );
}

export default App;