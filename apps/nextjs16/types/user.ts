import z from "zod";

export interface User {
	id: string,
	name: string,
	email: string,
	role?: "admin" | "user" | "staff"
}


export const userSchema = z
	.object({
		name: z.string().min(3, ({ message: "Minimal 3 karakter" })),
		email: z.string().email({ message: "Email tidak valid" }),
		role: z.string().min(3, ({ message: "Minimal 3 karakter" })),
		// password: z.string().min(8, { message: "Minimal 8 karakter" }),
		// confirmPassword: z.string().min(8, { message: "Minimal 8 karakter" }),
	})
