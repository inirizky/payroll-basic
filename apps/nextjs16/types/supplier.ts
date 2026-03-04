import z from "zod";

export interface Supplier {
	id: string,
	name: string,
	phone?: string | null
	address?: string | null
}


export const supplierSchema = z
	.object({
		name: z.string().min(3, ({ message: "Minimal 3 karakter" })),
		phone: z.string().min(3, ({ message: "Minimal 3 karakter" })),
		address: z.string().min(3, ({ message: "Minimal 3 karakter" })),
		// password: z.string().min(8, { message: "Minimal 8 karakter" }),
		// confirmPassword: z.string().min(8, { message: "Minimal 8 karakter" }),
	})
