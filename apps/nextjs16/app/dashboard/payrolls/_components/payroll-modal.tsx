"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { PayrollFormValues, payrollSchema, Employee } from "@/types/payroll";
import { useCreatePayroll, useEmployees } from "@/hooks/use-payroll";
import { Plus, Trash, Calculator } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface PayrollModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function PayrollModal({ isOpen, onClose }: PayrollModalProps) {
    const { data: employees } = useEmployees();
    const createPayroll = useCreatePayroll();
    const [baseSalary, setBaseSalary] = useState(0);

    const form = useForm<PayrollFormValues>({
        resolver: zodResolver(payrollSchema),
        defaultValues: {
            employeeId: "",
            periodMonth: new Date().getMonth() + 1,
            periodYear: new Date().getFullYear(),
            allowances: [],
            deductions: [],
        },
    });

    const { fields: allowanceFields, append: appendAllowance, remove: removeAllowance } = useFieldArray({
        control: form.control,
        name: "allowances",
    });

    const { fields: deductionFields, append: appendDeduction, remove: removeDeduction } = useFieldArray({
        control: form.control,
        name: "deductions",
    });

    const selectedEmployeeId = form.watch("employeeId");

    useEffect(() => {
        if (selectedEmployeeId && employees) {
            const emp = employees.find((e) => e.id === selectedEmployeeId);
            if (emp && emp.salary) {
                setBaseSalary(emp.salary.baseSalary);
            } else {
                setBaseSalary(0);
            }
        }
    }, [selectedEmployeeId, employees]);

    const onSubmit = (values: PayrollFormValues) => {
        const totalAllowance = values.allowances.reduce((sum, a) => sum + Number(a.amount), 0);
        const totalDeduction = values.deductions.reduce((sum, d) => sum + Number(d.amount), 0);
        const netSalary = baseSalary + totalAllowance - totalDeduction;

        createPayroll.mutate(
            {
                ...values,
                baseSalary,
                totalAllowance,
                totalDeduction,
                netSalary,
            },
            {
                onSuccess: () => {
                    onClose();
                    form.reset();
                },
            }
        );
    };

    const currentTotalAllowance = form.watch("allowances").reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
    const currentTotalDeduction = form.watch("deductions").reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
    const currentNetSalary = baseSalary + currentTotalAllowance - currentTotalDeduction;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Generate Payroll</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="employeeId"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Employee</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select employee" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {employees?.map((emp) => (
                                                    <SelectItem key={emp.id} value={emp.id}>
                                                        {emp.name} ({emp.nik})
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormItem>
                                <FormLabel>Base Salary</FormLabel>
                                <div className="h-10 px-3 py-2 rounded-md border bg-muted text-sm flex items-center">
                                    Rp {baseSalary.toLocaleString("id-ID")}
                                </div>
                            </FormItem>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="periodMonth"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Month</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(parseInt(v))} defaultValue={field.value.toString()}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Month" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {Array.from({ length: 12 }).map((_, i) => (
                                                    <SelectItem key={i + 1} value={(i + 1).toString()}>
                                                        {new Date(0, i).toLocaleString("default", { month: "long" })}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="periodYear"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Year</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value))} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <Separator />

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium">Allowances</h3>
                                <Button type="button" variant="outline" size="sm" onClick={() => appendAllowance({ name: "", amount: 0 })}>
                                    <Plus className="h-4 w-4 mr-1" /> Add
                                </Button>
                            </div>
                            {allowanceFields.map((field, index) => (
                                <div key={field.id} className="flex gap-2 items-end">
                                    <FormField
                                        control={form.control}
                                        name={`allowances.${index}.name`}
                                        render={({ field }) => (
                                            <FormItem className="flex-1">
                                                <FormControl>
                                                    <Input placeholder="Bonus, Transport, etc." {...field} />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name={`allowances.${index}.amount`}
                                        render={({ field }) => (
                                            <FormItem className="w-32">
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeAllowance(index)}>
                                        <Trash className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-destructive">Deductions</h3>
                                <Button type="button" variant="outline" size="sm" onClick={() => appendDeduction({ name: "", amount: 0 })}>
                                    <Plus className="h-4 w-4 mr-1" /> Add
                                </Button>
                            </div>
                            {deductionFields.map((field, index) => (
                                <div key={field.id} className="flex gap-2 items-end">
                                    <FormField
                                        control={form.control}
                                        name={`deductions.${index}.name`}
                                        render={({ field }) => (
                                            <FormItem className="flex-1">
                                                <FormControl>
                                                    <Input placeholder="Tax, Insurance, etc." {...field} />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name={`deductions.${index}.amount`}
                                        render={({ field }) => (
                                            <FormItem className="w-32">
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeDeduction(index)}>
                                        <Trash className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>

                        <Separator />

                        <div className="bg-primary/5 p-4 rounded-lg space-y-2 border border-primary/10">
                            <div className="flex justify-between text-sm">
                                <span>Total Allowance:</span>
                                <span className="text-green-600 font-medium">+ Rp {currentTotalAllowance.toLocaleString("id-ID")}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Total Deduction:</span>
                                <span className="text-red-600 font-medium">- Rp {currentTotalDeduction.toLocaleString("id-ID")}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                <span>Net Salary:</span>
                                <span className="text-primary">Rp {currentNetSalary.toLocaleString("id-ID")}</span>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type="submit" className="w-full" disabled={createPayroll.isPending || !selectedEmployeeId}>
                                <Calculator className="mr-2 h-4 w-4" /> Generate Payroll
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
