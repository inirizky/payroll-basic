import { Hono } from 'hono'
import { prisma } from '../db.js'

const router = new Hono()

// Get all deductions
router.get('/', async (c) => {
	try {
		const deductions = await prisma.deduction.findMany({
			include: {
				payroll: true,
			},
		})
		return c.json(deductions)
	} catch (error) {
		return c.json({ error: 'Failed to fetch deductions' }, 500)
	}
})

// Get deduction by ID
router.get('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const deduction = await prisma.deduction.findUnique({
			where: { id },
			include: {
				payroll: true,
			},
		})
		if (!deduction) {
			return c.json({ error: 'Deduction not found' }, 404)
		}
		return c.json(deduction)
	} catch (error) {
		return c.json({ error: 'Failed to fetch deduction' }, 500)
	}
})

// Get deductions by payroll ID
router.get('/payroll/:payrollId', async (c) => {
	try {
		const { payrollId } = c.req.param()
		const deductions = await prisma.deduction.findMany({
			where: { payrollId },
			include: {
				payroll: true,
			},
		})
		return c.json(deductions)
	} catch (error) {
		return c.json({ error: 'Failed to fetch deductions' }, 500)
	}
})

// Create deduction
router.post('/', async (c) => {
	try {
		const body = await c.req.json()
		const deduction = await prisma.deduction.create({
			data: {
				name: body.name,
				amount: body.amount,
				payrollId: body.payrollId,
			},
			include: {
				payroll: true,
			},
		})
		return c.json(deduction, 201)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to create deduction' }, 500)
	}
})

// Update deduction
router.put('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const body = await c.req.json()
		const deduction = await prisma.deduction.update({
			where: { id },
			data: {
				name: body.name,
				amount: body.amount,
			},
			include: {
				payroll: true,
			},
		})
		return c.json(deduction)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to update deduction' }, 500)
	}
})

// Delete deduction
router.delete('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		await prisma.deduction.delete({
			where: { id },
		})
		return c.json({ message: 'Deduction deleted successfully' })
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to delete deduction' }, 500)
	}
})

export default router
