import { z } from "zod";

export enum EmploymentStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export const employeeSchema = z.object({
  nik: z.string().min(1, "NIK is required"),
  name: z.string().min(3, "Name must be at least 3 characters"),
  position: z.string().min(1, "Position is required"),
  department: z.string().optional().nullable(),
  joinDate: z.string().or(z.date()),
  status: z.nativeEnum(EmploymentStatus).default(EmploymentStatus.ACTIVE),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export interface Employee {
  id: string;
  nik: string;
  name: string;
  position: string;
  department: string | null;
  joinDate: string;
  status: EmploymentStatus;
  salary?: Salary | null;
  createdAt: string;
  updatedAt: string;
}

export interface Salary {
  id: string;
  employeeId: string;
  baseSalary: number;
}

export interface Allowance {
  id: string;
  name: string;
  amount: number;
  payrollId: string;
}

export interface Deduction {
  id: string;
  name: string;
  amount: number;
  payrollId: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  periodMonth: number;
  periodYear: number;
  baseSalary: number;
  totalAllowance: number;
  totalDeduction: number;
  netSalary: number;
  employee?: Employee;
  allowances?: Allowance[];
  deductions?: Deduction[];
  createdAt: string;
}

export const payrollSchema = z.object({
  employeeId: z.string().min(1, "Employee is required"),
  periodMonth: z.number().min(1).max(12),
  periodYear: z.number().min(2000),
  allowances: z.array(z.object({
    name: z.string().min(1, "Name is required"),
    amount: z.coerce.number().min(0),
  })).default([]),
  deductions: z.array(z.object({
    name: z.string().min(1, "Name is required"),
    amount: z.coerce.number().min(0),
  })).default([]),
});

export type PayrollFormValues = z.infer<typeof payrollSchema>;
