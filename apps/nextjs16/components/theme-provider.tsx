"use client"

import * as React from "react"
import {
	QueryClient,
	QueryClientProvider,
	useQuery,
} from '@tanstack/react-query'
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({
	children,
	...props
}: React.ComponentProps<typeof NextThemesProvider>) {
	const queryClient = new QueryClient()
	return <NextThemesProvider {...props}>
		<QueryClientProvider client={queryClient}>
			{children}
		</QueryClientProvider>
	</NextThemesProvider>
}