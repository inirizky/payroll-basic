import { auth } from "@/lib/auth";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

export const getAllUser = cache(async () => {

	try {
		const { users } = await auth.api.listUsers({
			query: { limit: 100, offset: 0 },
			headers: await headers(),
		});
		// Handle successful response
		return {
			data: users
		}
	} catch (error) {
		console.error('Cannot list users:', error);
		return redirect('/')
	}
})
