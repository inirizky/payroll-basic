import { prisma } from '@/lib/prisma'



export async function getAllProduct() {
	try {
		const response = await prisma.product.findMany({
			include: {
				category: {
					select: {
						name: true
					}
				},
				supplier: {
					select: {
						name: true
					}
				}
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



