'use client';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
function providers({children}) {
    const queryClient = new QueryClient();
    return (
        <QueryClientProvider client={queryClient}>
            <AppRouterCacheProvider>
                {children}
            </AppRouterCacheProvider>
        </QueryClientProvider>
    )
}

export default providers
