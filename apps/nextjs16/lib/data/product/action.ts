"use server"
import { prisma } from "@/lib/prisma";
import { Product } from "@/types/product";

export async function addProduct(data: Product) {
	try {
		await prisma.product.create({
			data: {
				name: data.name,
				sku: data.sku,
				unit: data.unit,
				categoryId: data.categoryId,
				supplierId: data.supplierId,
				stock: data.stock,
				minStock: data.minStock,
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

export async function updateProduct(id: string, data: Product) {
	try {
		const response = await prisma.product.update({
			where: {
				id
			},
			data: {
				name: data.name,
				sku: data.sku,
				unit: data.unit,
				categoryId: data.categoryId,
				supplierId: data.supplierId,
				stock: data.stock,
				minStock: data.minStock,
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