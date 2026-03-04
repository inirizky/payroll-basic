import z from "zod";
import { Product } from "./product";

export interface Category {
	id: string,
	name: string,
	products?: Product,

}


export const categorySchema = z
	.object({
		name: z.string().min(3, ({ message: "Minimal 3 karakter" }))
	})
