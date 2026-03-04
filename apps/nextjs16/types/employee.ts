import { z } from "zod";
import { User } from "./user";

export const employeeSchema = z.object({

	name: z.string().min(3, ({ message: "Minimal 3 karakter" })),
	role: z.string().optional(),
	email: z.string().email(),
	phone: z.string().optional().nullable(),
	hireDate: z.date(),
	salary: z.coerce.number().optional().nullable(),
	departmentId: z.string(),
	positionId: z.string(),
});

export interface Employee {
	id: string;
	name: string,
	role?: "admin" | "user" | "staff"
	userId: string;
	user?: User | null;
	employeeId: string;
	email: string;
	phone?: string | null;
	hireDate: Date;
	salary?: number | null;
	departmentId: string;
	positionId: string;
	createdAt: Date;
	updatedAt: Date;
}
