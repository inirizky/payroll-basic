"use server"
import { auth } from "@/lib/auth";
import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { Category } from "@/types/category";
import { redirect } from "next/navigation";

function getAttendanceStatus(checkInTime: any) {
	// Jam kerja mulai 09:00 dan selesai 17:00
	const workStart = new Date(checkInTime);
	workStart.setHours(9, 0, 0, 0); // 09:00:00

	const workEnd = new Date(checkInTime);
	workEnd.setHours(17, 0, 0, 0); // 17:00:00

	// Jika check in lebih  dari jam 9 lewat 1 menit -> LATE

	if (checkInTime > workEnd) {
		throw Error("Bodoh mana boleh absen diluar jam kerja")
	}
	if (checkInTime > workStart) {
		return "LATE";
	}


	// Jika masih dalam jam kerja -> PRESENT
	return "PRESENT";
}


export async function makePresent(data?: any) {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}

	try {
		// Proses pendaftaran karyawan baru oleh Admin/HR
		console.log(data);


		const today = new Date()
		const start = new Date(today.setHours(0, 0, 0, 0))
		const end = new Date(today.setHours(23, 59, 59, 999))

		// 1 QUERY SAJA
		const employee = await prisma.employee.findFirstOrThrow({
			where: { userId: session.user.id },
			include: {
				attendances: {
					where: {
						date: {
							gte: start,
							lte: end,
						},
					},
					take: 1, // bisa pakai ini biar jelas maks 1 attendance
				},
			},
		})
		// Ambil attendance hari ini
		const todayAttendance = employee.attendances[0] ?? null

		// ✅ CASE 1: SUDAH CHECK-IN → CHECK-OUT
		if (todayAttendance && (todayAttendance.status === "PRESENT" || todayAttendance.status === "LATE")) {
			await prisma.attendance.update({
				where: { id: todayAttendance.id },
				data: {
					checkOut: new Date(),
				},
			})

			return {
				success: true,
				message: "Your checkout has been recorded",
			}
		}

		// ✅ CASE 2: SUDAH ADA STATUS NON-HADIR
		if (todayAttendance && ["SICK", "LEAVE", "ABSENT"].includes(todayAttendance.status)) {
			throw new Error("You already have a non-attendance status today");
		}

		// ✅ CASE 3: BELUM ADA ATTENDANCE → CHECK-IN
		await prisma.attendance.create({
			data: {
				employeeId: employee.id,
				date: new Date(),
				status: getAttendanceStatus(today),
			},
		})

		return {
			success: true,
			message: "Your attendance has been recorded",
		}


	} catch (error) {
		console.log(error);

		return {
			success: false,
			message: error?.message
		}
	}
}
export async function createAttendence(data: any) {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}

	try {
		// Proses pendaftaran karyawan baru oleh Admin/HR
		console.log(data);
		await prisma.attendance.create({
			data: {
				employeeId: session.user.id,
				date: new Date(),
				status: data.status
			}
		})

		return {
			success: true,
			// data: response
		}
	} catch (error) {
		console.log(error);

		return {
			success: false,
			error
		}
	}
}

export async function updateCategory(id: string, data: Category) {
	const session = await getSession()
	if (!session?.user) {
		return redirect('/auth/login')
	}
	if (session.user.role !== 'admin')
		return {
			success: false,
			error: 'Forbidden - Not Authorize'
		}

	try {
		const response = await prisma.category.update({
			where: {
				id
			},
			data: {
				name: data.name,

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

export async function deleteSupplier(supplierId: string) {
	try {
		const response = await prisma.supplier.delete({
			where: {
				id: supplierId,
			},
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