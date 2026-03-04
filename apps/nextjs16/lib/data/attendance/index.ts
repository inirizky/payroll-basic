import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation';



export async function getAllAttendance() {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}

	try {
		const response = await prisma.attendance.findMany({
			include: {
				employee: {
					select: {
						user: {
							select: {
								name: true
							}
						}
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
export async function getAllAttendanceUser() {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}

	try {
		const employee = await prisma.employee.findFirstOrThrow({
			where: {
				userId: session.user.id
			},

		})
		const response = await prisma.attendance.findMany({
			where: {
				employeeId: employee.id
			},
			include: {
				employee: {
					select: {
						user: {
							select: {
								name: true
							}
						}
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



