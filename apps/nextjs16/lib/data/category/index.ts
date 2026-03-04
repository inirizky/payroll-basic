import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation';



export async function getAllCategory() {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}
	try {
		const response = await prisma.category.findMany()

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



