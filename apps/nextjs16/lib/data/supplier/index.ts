import { prisma } from '@/lib/prisma'



export async function getAllSuplier() {
	try {
		const response = await prisma.supplier.findMany()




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



