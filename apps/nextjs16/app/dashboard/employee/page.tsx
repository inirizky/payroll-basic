// page.tsx
'use client'
import { SiteHeader } from '@/components/site-header'
import React, { Suspense } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { DataTable } from './_components/data-table'
import { Skeleton } from "@/components/ui/skeleton"
import { getAllEmploye } from '@/lib/data/employee'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'


// 1. Pindahkan logic fetching ke komponen async terpisah
async function EmployeeContainer() {
	// Fetching terjadi di sini
	const employee = await getAllEmploye()
	console.log(employee);



	// Render table setelah data siap
	return <DataTable data={employee.data || []} />
}

// 2. Komponen Loading (Skeleton)
function TableSkeleton() {
	return (
		<div className="space-y-4">
			<div className="flex justify-between">
				<Skeleton className="h-10 w-[250px]" />
				{/* <Skeleton className="h-10 w-[150px]" /> */}
			</div>
			<Skeleton className="h-[200px] w-full rounded-md" />
		</div>
	)
}

// 3. Page Utama (Sekarang Non-Blocking!)
export default function Page() {

	const { data, isLoading } = useQuery({
		queryKey: ['employees'],
		queryFn: async () => (await api.get('/employees')).data,
		refetchOnWindowFocus: false, // ga refetch tiap window focus
		staleTime: 1000 * 60 * 5, // 5 menit, data dianggap fresh
	});

	console.log(data);


	return (
		<>
			<SiteHeader title="Product" />
			<Card>
				<CardContent className='flex flex-col gap-6'>
					<div className='space-y-2'>
						<h1 className="text-2xl font-bold">Employee</h1>
						<p className="text-muted-foreground text-sm text-balance">
							You can setting up your Product here
						</p>
					</div>

					{/* <Suspense fallback={<TableSkeleton />}>
						<EmployeeContainer />
					</Suspense> */}
					{isLoading ? <TableSkeleton /> : <DataTable data={data || []} />}

				</CardContent>
			</Card>
		</>
	)
}