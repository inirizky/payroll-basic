import z from "zod";
import { Category } from "./category";
import { Supplier } from "./supplier";

export interface Product {
	id: string
	name: string
	sku: string
	categoryId: string
	category?: Category
	supplierId: string
	supplier?: Supplier
	unit: string
	stock: number
	minStock: number
	createdAt: Date
}

export const productSchema = z.object({
	name: z.string().min(1, "Nama produk tidak boleh kosong"),

	sku: z.string().min(1, "SKU wajib diisi"),

	categoryId: z.string().min(1, "Category ID wajib diisi"),

	supplierId: z.string().min(1, "Supplier ID wajib diisi"),

	unit: z.string().min(1, "Satuan produk wajib diisi"),

	stock: z.coerce.number()
		.int()
		.nonnegative()
		.default(0),

	minStock: z.coerce.number()
		.int()
		.nonnegative()
		.default(0),
});
