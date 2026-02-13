'use client'

import { queryDefaults } from "@/lib/react-query/config";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { PropsWithChildren, useState } from "react"

export default function LayoutProviders({ children }: PropsWithChildren) {
    const [client] = useState(() => new QueryClient({ defaultOptions: queryDefaults }))

    return (
        <QueryClientProvider client={client}>
            {children}
        </QueryClientProvider>
    )

}