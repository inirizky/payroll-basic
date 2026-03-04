"use server"
import { prisma } from "@/lib/prisma";

export async function addSupplier(supplier: any) {
	try {
		await prisma.supplier.create({
			data: {
				name: supplier.name,
				address: supplier.address,
				phone: supplier.phone,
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

export async function updateSupplier(id: string, supplier: any) {
	try {
		const response = await prisma.supplier.update({
			where: {
				id,
			},
			data: {
				name: supplier.name,
				address: supplier.address,
				phone: supplier.phone,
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