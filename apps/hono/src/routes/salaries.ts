import { Hono } from 'hono'
import { prisma } from '../db.js'

const router = new Hono()

// Get all salaries
router.get('/', async (c) => {
	try {
		const salaries = await prisma.salary.findMany({
			include: {
				employee: true,
			},
		})
		return c.json(salaries)
	} catch (error) {
		return c.json({ error: 'Failed to fetch salaries' }, 500)
	}
})

// Get salary by ID
router.get('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const salary = await prisma.salary.findUnique({
			where: { id },
			include: {
				employee: true,
			},
		})
		if (!salary) {
			return c.json({ error: 'Salary not found' }, 404)
		}
		return c.json(salary)
	} catch (error) {
		return c.json({ error: 'Failed to fetch salary' }, 500)
	}
})

// Get salary by employee ID
router.get('/employee/:employeeId', async (c) => {
	try {
		const { employeeId } = c.req.param()
		const salary = await prisma.salary.findUnique({
			where: { employeeId },
			include: {
				employee: true,
			},
		})
		if (!salary) {
			return c.json({ error: 'Salary not found for this employee' }, 404)
		}
		return c.json(salary)
	} catch (error) {
		return c.json({ error: 'Failed to fetch salary' }, 500)
	}
})

// Create salary
router.post('/', async (c) => {
	try {
		const body = await c.req.json()
		const salary = await prisma.salary.create({
			data: {
				employeeId: body.employeeId,
				baseSalary: body.baseSalary,
			},
			include: {
				employee: true,
			},
		})
		return c.json(salary, 201)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to create salary' }, 500)
	}
})

// Update salary
router.put('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const body = await c.req.json()
		const salary = await prisma.salary.update({
			where: { id },
			data: {
				baseSalary: body.baseSalary,
			},
			include: {
				employee: true,
			},
		})
		return c.json(salary)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to update salary' }, 500)
	}
})

// Delete salary
router.delete('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		await prisma.salary.delete({
			where: { id },
		})
		return c.json({ message: 'Salary deleted successfully' })
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to delete salary' }, 500)
	}
})

export default router
