"use server"
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { Category } from "@/types/category";
import { redirect } from "next/navigation";

export async function addCategory(data: Category) {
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
		await prisma.category.create({
			data: {
				name: data.name
			}
		})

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