import { Hono } from 'hono'
import { prisma } from '../db.js'

const router = new Hono()

// Get all allowances
router.get('/', async (c) => {
	try {
		const allowances = await prisma.allowance.findMany({
			include: {
				payroll: true,
			},
		})
		return c.json(allowances)
	} catch (error) {
		return c.json({ error: 'Failed to fetch allowances' }, 500)
	}
})

// Get allowance by ID
router.get('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const allowance = await prisma.allowance.findUnique({
			where: { id },
			include: {
				payroll: true,
			},
		})
		if (!allowance) {
			return c.json({ error: 'Allowance not found' }, 404)
		}
		return c.json(allowance)
	} catch (error) {
		return c.json({ error: 'Failed to fetch allowance' }, 500)
	}
})

// Get allowances by payroll ID
router.get('/payroll/:payrollId', async (c) => {
	try {
		const { payrollId } = c.req.param()
		const allowances = await prisma.allowance.findMany({
			where: { payrollId },
			include: {
				payroll: true,
			},
		})
		return c.json(allowances)
	} catch (error) {
		return c.json({ error: 'Failed to fetch allowances' }, 500)
	}
})

// Create allowance
router.post('/', async (c) => {
	try {
		const body = await c.req.json()
		const allowance = await prisma.allowance.create({
			data: {
				name: body.name,
				amount: body.amount,
				payrollId: body.payrollId,
			},
			include: {
				payroll: true,
			},
		})
		return c.json(allowance, 201)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to create allowance' }, 500)
	}
})

// Update allowance
router.put('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const body = await c.req.json()
		const allowance = await prisma.allowance.update({
			where: { id },
			data: {
				name: body.name,
				amount: body.amount,
			},
			include: {
				payroll: true,
			},
		})
		return c.json(allowance)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to update allowance' }, 500)
	}
})

// Delete allowance
router.delete('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		await prisma.allowance.delete({
			where: { id },
		})
		return c.json({ message: 'Allowance deleted successfully' })
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to delete allowance' }, 500)
	}
})

export default router
