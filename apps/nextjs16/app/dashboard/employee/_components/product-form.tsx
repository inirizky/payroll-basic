'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { addSupplier, updateSupplier } from "@/lib/data/supplier/action"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Product, productSchema } from "@/types/product"
// import { addProduct, updateProduct } from "@/lib/data/product/action"

import { useEffect, useState } from "react"
import { getAllSuplier } from "@/lib/data/supplier"
import { Supplier } from "@/types/supplier"
import { useQuery } from "@tanstack/react-query"
import api from "@/lib/api"
import { Category } from "@/types/category"
import { Skeleton } from "@/components/ui/skeleton"
import { employeeSchema } from "@/types/employee"
// import { addEmployee } from "@/lib/data/employee/action"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"


export default function EmployeeForm({
	data,
	onOpenChange
}: {
	data?: any,

	onOpenChange?: (open: boolean) => void;
}) {
	const router = useRouter()
	const isEditMode = !!data;
	const submitButtonText = isEditMode ? "Add Product" : "Adding Product";
	const { data: department, isLoading: departmentLoading } = useQuery({
		queryKey: ['departmenet'],
		queryFn: async () => (await api.get('/department')).data.data,
		refetchOnWindowFocus: false, // ga refetch tiap window focus
		staleTime: 1000 * 60 * 5, // 5 menit, data dianggap fresh
	});
	const { data: position, isLoading: positionLoading } = useQuery({
		queryKey: ['position'],
		queryFn: async () => (await api.get('/position')).data.data,
		refetchOnWindowFocus: false, // ga refetch tiap window focus
		staleTime: 1000 * 60 * 5, // 5 menit, data dianggap fresh
	});


	const form = useForm({
		resolver: zodResolver(employeeSchema),
		defaultValues: {
			name: data?.name || "",
			email: data?.email || "",
			departmentId: data?.departmentId || "",
			positionId: data?.positionId || "",
			salary: data?.salary || 0,
			phone: data?.phone || ""
		},
	})

	const { isDirty, isSubmitting } = form.formState;

	// --- 5. Fungsi Submit Form dengan Logika Add/Edit ---
	const onSubmit = async (values: any) => {
		try {
			let response;

			// if (isEditMode) {
			// 	// Mode EDIT: Panggil API Update
			// 	response = await updateProduct(data.id, values);
			// } else {
			// 	// Mode ADD: Panggil API Create
			// 	response = await addEmployee(values);
			// }

			// Asumsi penanganan error dari response API
			if ((response as any).error) {
				console.error(`Error ${isEditMode ? 'update' : 'add'} supplier:`, (response as any).error);
				toast.error((response as any).error.message || `Gagal ${isEditMode ? 'mengupdate' : 'menambahkan'} supplier`);
				return;
			}

			// Sukses
			toast.success(`Supplier ${values.name} berhasil ${isEditMode ? 'diperbarui' : 'ditambahkan'}!`);
			form.reset(values);

			// Tutup dialog/modal jika fungsi disediakan
			onOpenChange?.(false);

			// Refresh router untuk memuat data baru di Server Components
			router.refresh();

		} catch (err) {
			console.error("Unexpected error:", err);
			toast.error("Terjadi kesalahan sistem.");
		}
	}


	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className="space-y-6"
			>

				<FormField
					control={form.control}
					name="name"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Full name</FormLabel>
							<FormControl>
								<Input
									type="text"
									placeholder="Full name"
									{...field}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<div className="flex gap-4">
					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email</FormLabel>
								<FormControl>
									<Input
										type="text"
										placeholder="user@email.com"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="phone"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Phone Number</FormLabel>
								<FormControl>
									<Input
										type="text"
										placeholder="081232323123"
										value={field.value as string}  // ✅ Cast ke string
										onChange={(e) => {
											const value = e.target.value.replace(/[^\d]/g, '');
											field.onChange(value);
										}}
										onBlur={field.onBlur}
										name={field.name}
										ref={field.ref}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
				<FormField
					control={form.control}
					name="salary"
					render={({ field }) => (
						<FormItem>
							<FormLabel>Salary</FormLabel>
							<FormControl>
								<Input
									type="number"
									placeholder="10"
									value={field.value as string}  // ✅ Cast ke string
									onChange={(e) => {
										const value = e.target.value.replace(/[^\d]/g, '');
										field.onChange(value);
									}}
									onBlur={field.onBlur}
									name={field.name}
									ref={field.ref}
								/>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>
				<FormField
					control={form.control}
					name="hireDate" // contoh field tanggal
					render={({ field }) => (
						<FormItem>
							<FormLabel>Tanggal</FormLabel>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-start text-left"
									>
										{field.value ? format(field.value, "dd/MM/yyyy") : "Pilih tanggal"}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										selected={field.value}
										onSelect={(date) => field.onChange(date)}
									/>
								</PopoverContent>
							</Popover>
							<FormMessage />
						</FormItem>
					)}
				/>
				<div className="flex gap-4">
					<FormField
						control={form.control}
						name="departmentId"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Department</FormLabel>
								<FormControl>
									{departmentLoading ? (
										<Skeleton className="w-full h-8" />
									) : <Select

										name={field.name}
										defaultValue={field.value}
										onValueChange={field.onChange}

									>
										<SelectTrigger
											id="form-tanstack-select-language"

											className="w-40"
										>
											<SelectValue placeholder="Select" />
										</SelectTrigger>
										<SelectContent position="item-aligned">
											{department?.map((item: any) => (
												<SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
											))}
										</SelectContent>
									</Select>}
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					{<FormField
						control={form.control}
						name="positionId"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Position</FormLabel>
								<FormControl>
									<Select
										name={field.name}
										defaultValue={field.value}
										onValueChange={field.onChange}
									>
										<SelectTrigger
											id="form-tanstack-select-language"

											className="w-40"
										>
											<SelectValue placeholder="Select" />
										</SelectTrigger>
										<SelectContent position="item-aligned">
											{position?.map((item: Supplier) => (
												<SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
											))}
										</SelectContent>
									</Select>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>}
				</div>



				{/* Tombol Submit */}
				<Button
					type="submit"
					className="w-full"
					// Hanya aktifkan jika form kotor (ada perubahan) DAN tidak sedang submit
					disabled={!isDirty || isSubmitting}
				>
					{/* Teks tombol dinamis: "Tambah Supplier" atau "Simpan Perubahan" */}
					{isSubmitting ? "Memproses..." : submitButtonText}
				</Button>

			</form>
		</Form >
	)
}