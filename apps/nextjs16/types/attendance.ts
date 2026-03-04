import { Employee } from "./employee"

export type AttendanceStatus =
	| "PRESENT"
	| "ABSENT"
	| "LATE"
	| "SICK"
	| "LEAVE"

export interface Attendance {
	id: string
	employeeId: string
	employee?: Employee | null
	date: Date
	status: AttendanceStatus
	checkIn: Date
	checkOut?: Date | null
	createdAt: Date
	updatedAt: Date
}
