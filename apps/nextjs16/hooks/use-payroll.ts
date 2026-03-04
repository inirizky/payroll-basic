import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { Employee, Salary, Payroll, EmployeeFormValues, PayrollFormValues } from "@/types/payroll";
import { toast } from "sonner";

// --- Employees ---
export const useEmployees = () => {
    return useQuery<Employee[]>({
        queryKey: ["employees"],
        queryFn: async () => {
            const { data } = await api.get("/employees");
            return data;
        },
    });
};

export const useCreateEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: EmployeeFormValues) => {
            const { data } = await api.post("/employees", payload);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            toast.success("Employee created successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to create employee");
        },
    });
};

export const useUpdateEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, payload }: { id: string; payload: EmployeeFormValues }) => {
            const { data } = await api.put(`/employees/${id}`, payload);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            toast.success("Employee updated successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to update employee");
        },
    });
};

export const useDeleteEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const { data } = await api.delete(`/employees/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            toast.success("Employee deleted successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to delete employee");
        },
    });
};

// --- Salaries ---
export const useSalaries = () => {
    return useQuery<Salary[]>({
        queryKey: ["salaries"],
        queryFn: async () => {
            const { data } = await api.get("/salaries");
            return data;
        },
    });
};

export const useSaveSalary = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, employeeId, baseSalary }: { id?: string; employeeId: string; baseSalary: number }) => {
            if (id) {
                const { data } = await api.put(`/salaries/${id}`, { baseSalary });
                return data;
            } else {
                const { data } = await api.post("/salaries", { employeeId, baseSalary });
                return data;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["employees"] });
            queryClient.invalidateQueries({ queryKey: ["salaries"] });
            toast.success("Salary saved successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to save salary");
        },
    });
};

// --- Payrolls ---
export const usePayrolls = () => {
    return useQuery<Payroll[]>({
        queryKey: ["payrolls"],
        queryFn: async () => {
            const { data } = await api.get("/payrolls");
            return data;
        },
    });
};

export const useCreatePayroll = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: PayrollFormValues & { baseSalary: number, totalAllowance: number, totalDeduction: number, netSalary: number }) => {
            const { data } = await api.post("/payrolls", payload);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["payrolls"] });
            toast.success("Payroll generated successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to generate payroll");
        },
    });
};

export const useDeletePayroll = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const { data } = await api.delete(`/payrolls/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["payrolls"] });
            toast.success("Payroll deleted successfully");
        },
        onError: (error: any) => {
            toast.error(error.message || "Failed to delete payroll");
        },
    });
};
