import { prisma } from '@/lib/prisma'
import { cache } from 'react'
type User = {
	id: string,

}

export async function getUser({ id }: User) {
	try {
		const user = await prisma.user.findUnique({
			where: {
				id
			}
		})

		return {
			data: user
		}
	} catch (error) {
		return {
			error
		}
	}
}
export const getUsers = cache(async () => {
	try {
		const users = await prisma.user.findMany({
			select: {
				id: true,
				name: true,
				email: true,
				role: true
			}
		})

		return {
			data: users
		}
	} catch (error) {
		return {
			error
		}
	}
})
export async function updateUser(user: any) {
	try {
		const users = await prisma.user.update({
			where: {
				id: user.id,
			},
			data: {
				name: user.name,
				email: user.email,
				role: user.role
			}
		})

		return {
			data: users
		}
	} catch (error) {
		return {
			error
		}
	}
}
