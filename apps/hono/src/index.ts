import { serve } from '@hono/node-server'
import { Hono } from 'hono'

import employeesRouter from './routes/employees.js'
import salariesRouter from './routes/salaries.js'
import payrollsRouter from './routes/payrolls.js'
import allowancesRouter from './routes/allowances.js'
import deductionsRouter from './routes/deductions.js'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { prettyJSON } from 'hono/pretty-json'

const app = new Hono()

app.use(cors({
  origin: 'http://localhost:3001',

  maxAge: 600,
  credentials: true,
}));
app.use("*", logger());
app.use("*", prettyJSON());

// Health check endpoint
app.get('/', (c) => {
  return c.json({
    message: 'Payroll Management API',
    version: '1.0.0',
    endpoints: {
      employees: '/api/employees',
      salaries: '/api/salaries',
      payrolls: '/api/payrolls',
      allowances: '/api/allowances',
      deductions: '/api/deductions',
    },
  })
})

// API Routes
app.route('/api/employees', employeesRouter)
app.route('/api/salaries', salariesRouter)
app.route('/api/payrolls', payrollsRouter)
app.route('/api/allowances', allowancesRouter)
app.route('/api/deductions', deductionsRouter)

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);