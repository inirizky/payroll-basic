import { Hono } from 'hono'
import { prisma } from '../db.js'

const router = new Hono()

// Get all employees
router.get('/', async (c) => {
	try {
		const employees = await prisma.employee.findMany({
			include: {
				salary: true,
			},
		})
		return c.json(employees)
	} catch (error) {
		return c.json({ error: 'Failed to fetch employees' }, 500)
	}
})

// Get employee by ID
router.get('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const employee = await prisma.employee.findUnique({
			where: { id },
			include: {
				salary: true,
				payrolls: true,
			},
		})
		if (!employee) {
			return c.json({ error: 'Employee not found' }, 404)
		}
		return c.json(employee)
	} catch (error) {
		return c.json({ error: 'Failed to fetch employee' }, 500)
	}
})

// Create employee
router.post('/', async (c) => {
	try {
		const body = await c.req.json()
		const employee = await prisma.employee.create({
			data: {
				nik: body.nik,
				name: body.name,
				position: body.position,
				department: body.department,
				joinDate: new Date(body.joinDate),
				status: body.status || 'ACTIVE',
			},
			include: {
				salary: true,
			},
		})
		return c.json(employee, 201)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to create employee' }, 500)
	}
})

// Update employee
router.put('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const body = await c.req.json()
		const employee = await prisma.employee.update({
			where: { id },
			data: {
				nik: body.nik,
				name: body.name,
				position: body.position,
				department: body.department,
				joinDate: body.joinDate ? new Date(body.joinDate) : undefined,
				status: body.status,
			},
			include: {
				salary: true,
			},
		})
		return c.json(employee)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to update employee' }, 500)
	}
})

// Delete employee
router.delete('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		await prisma.employee.delete({
			where: { id },
		})
		return c.json({ message: 'Employee deleted successfully' })
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to delete employee' }, 500)
	}
})

export default router
