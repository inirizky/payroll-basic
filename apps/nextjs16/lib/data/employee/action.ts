"use server"
import { auth } from "@/lib/auth";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { Category } from "@/types/category";
import { redirect } from "next/navigation";

export async function addEmployee(data: any) {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}
	if (session.user.role !== 'admin')
		return {
			success: false,
			error: 'Forbidden - Not Authorize'
		}

	try {
		// Proses pendaftaran karyawan baru oleh Admin/HR
		console.log(data);

		await prisma.$transaction(async (tx) => {
			const newUser = await auth.api.createUser({
				body: {
					email: data.email, // required
					password: "user123", // required
					name: data.name, // required
				},
			});
			// Langkah 2: Buat data Employee yang terhubung ke User

			await tx.employee.create({
				data: {
					employeeId: `EMP-${data.hireDate.getFullYear()}-${(newUser.user.id).slice(0, 4)}`,
					hireDate: data.hireDate,
					departmentId: data.departmentId, // Asumsi departemen sudah ada
					positionId: data.positionId, // Asumsi posisi sudah ada
					salary: data.salary,
					phone: data.phone,
					userId: newUser.user.id
				},
			});
		});



		return {
			success: true,
			// data: response
		}
	} catch (error) {
		console.log(error);

		return {
			success: false,
			error
		}
	}
}

export async function updateCategory(id: string, data: Category) {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}
	if (session.user.role !== 'admin')
		return {
			success: false,
			error: 'Forbidden - Not Authorize'
		}

	try {
		const response = await prisma.category.update({
			where: {
				id
			},
			data: {
				name: data.name,

			}
		})


		return {
			success: true,
			data: response
		}
	} catch (error) {
		console.log(error);

		return {
			success: false,
			error
		}
	}
}

export async function deleteSupplier(supplierId: string) {
	try {
		const response = await prisma.supplier.delete({
			where: {
				id: supplierId,
			},
		})

		return {
			success: true,
			data: response
		}
	} catch (error) {
		console.log(error);

		return {
			success: false,
			error
		}
	}
}