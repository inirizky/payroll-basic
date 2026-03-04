import { Hono } from 'hono'
import { prisma } from '../db.js'

const router = new Hono()

// Get all payrolls
router.get('/', async (c) => {
	try {
		const payrolls = await prisma.payroll.findMany({
			include: {
				employee: true,
				allowances: true,
				deductions: true,
			},
		})
		return c.json(payrolls)
	} catch (error) {
		return c.json({ error: 'Failed to fetch payrolls' }, 500)
	}
})

// Get payroll by ID
router.get('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const payroll = await prisma.payroll.findUnique({
			where: { id },
			include: {
				employee: true,
				allowances: true,
				deductions: true,
			},
		})
		if (!payroll) {
			return c.json({ error: 'Payroll not found' }, 404)
		}
		return c.json(payroll)
	} catch (error) {
		return c.json({ error: 'Failed to fetch payroll' }, 500)
	}
})

// Get payroll by employee and period
router.get('/employee/:employeeId/:periodMonth/:periodYear', async (c) => {
	try {
		const { employeeId, periodMonth, periodYear } = c.req.param()
		const payroll = await prisma.payroll.findUnique({
			where: {
				employeeId_periodMonth_periodYear: {
					employeeId,
					periodMonth: parseInt(periodMonth),
					periodYear: parseInt(periodYear),
				},
			},
			include: {
				employee: true,
				allowances: true,
				deductions: true,
			},
		})
		if (!payroll) {
			return c.json({ error: 'Payroll not found' }, 404)
		}
		return c.json(payroll)
	} catch (error) {
		return c.json({ error: 'Failed to fetch payroll' }, 500)
	}
})

// Create payroll
router.post('/', async (c) => {
	try {
		const body = await c.req.json()

		// Check if payroll already exists for this period
		const existingPayroll = await prisma.payroll.findUnique({
			where: {
				employeeId_periodMonth_periodYear: {
					employeeId: body.employeeId,
					periodMonth: body.periodMonth,
					periodYear: body.periodYear,
				},
			},
		})

		if (existingPayroll) {
			return c.json({ error: 'Payroll for this employee and period already exists.' }, 409)
		}

		const payroll = await prisma.payroll.create({
			data: {
				employeeId: body.employeeId,
				periodMonth: body.periodMonth,
				periodYear: body.periodYear,
				baseSalary: body.baseSalary,
				totalAllowance: body.totalAllowance || 0,
				totalDeduction: body.totalDeduction || 0,
				netSalary: body.netSalary || body.baseSalary + (body.totalAllowance || 0) - (body.totalDeduction || 0),
			},
			include: {
				employee: true,
				allowances: true,
				deductions: true,
			},
		})
		return c.json(payroll, 201)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to create payroll' }, 500)
	}
})

// Update payroll
router.put('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		const body = await c.req.json()
		const payroll = await prisma.payroll.update({
			where: { id },
			data: {
				baseSalary: body.baseSalary,
				totalAllowance: body.totalAllowance,
				totalDeduction: body.totalDeduction,
				netSalary: body.netSalary,
			},
			include: {
				employee: true,
				allowances: true,
				deductions: true,
			},
		})
		return c.json(payroll)
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to update payroll' }, 500)
	}
})

// Delete payroll
router.delete('/:id', async (c) => {
	try {
		const { id } = c.req.param()
		await prisma.payroll.delete({
			where: { id },
		})
		return c.json({ message: 'Payroll deleted successfully' })
	} catch (error: any) {
		return c.json({ error: error.message || 'Failed to delete payroll' }, 500)
	}
})

export default router
