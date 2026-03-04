"use client";

import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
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
import { Employee, employeeSchema, EmployeeFormValues, EmploymentStatus } from "@/types/payroll";
import { useCreateEmployee, useUpdateEmployee } from "@/hooks/use-payroll";
import { toast } from "sonner";

interface EmployeeModalProps {
    isOpen: boolean;
    onClose: () => void;
    selectedEmployee: Employee | null;
}

export function EmployeeModal({ isOpen, onClose, selectedEmployee }: EmployeeModalProps) {
    const createEmployee = useCreateEmployee();
    const updateEmployee = useUpdateEmployee();

    const form = useForm<EmployeeFormValues>({
        resolver: zodResolver(employeeSchema),
        defaultValues: {
            nik: "",
            name: "",
            position: "",
            department: "",
            joinDate: new Date().toISOString().split("T")[0],
            status: EmploymentStatus.ACTIVE,
        },
    });

    const { reset, handleSubmit, control } = form;

    useEffect(() => {
        if (isOpen) {
            if (selectedEmployee) {
                reset({
                    nik: selectedEmployee.nik,
                    name: selectedEmployee.name,
                    position: selectedEmployee.position,
                    department: selectedEmployee.department || "",
                    joinDate: new Date(selectedEmployee.joinDate).toISOString().split("T")[0],
                    status: selectedEmployee.status,
                });
            } else {
                reset({
                    nik: "",
                    name: "",
                    position: "",
                    department: "",
                    joinDate: new Date().toISOString().split("T")[0],
                    status: EmploymentStatus.ACTIVE,
                });
            }
        }
    }, [selectedEmployee, reset, isOpen]);

    const onSubmit: SubmitHandler<EmployeeFormValues> = (values) => {
        console.log("Submitting employee values:", values);
        if (selectedEmployee) {
            updateEmployee.mutate(
                { id: selectedEmployee.id, payload: values },
                {
                    onSuccess: () => {
                        onClose();
                    },
                    onError: (err: any) => {
                        console.error("Update failed:", err);
                        toast.error(err.message || "Failed to update employee");
                    }
                }
            );
        } else {
            createEmployee.mutate(values, {
                onSuccess: () => {
                    onClose();
                },
                onError: (err: any) => {
                    console.error("Create failed:", err);
                    toast.error(err.message || "Failed to create employee");
                }
            });
        }
    };

    const onInvalid = (errors: any) => {
        console.error("Form validation errors:", errors);
        toast.error("Please check the form for errors");
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{selectedEmployee ? "Edit Employee" : "Add New Employee"}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-4">
                        <FormField
                            control={control}
                            name="nik"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>NIK</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Employee ID (NIK)" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Full Name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="position"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Position</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Software Engineer" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="department"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Department</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Engineering" {...field} value={field.value || ""} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={control}
                                name="joinDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Join Date</FormLabel>
                                        <FormControl>
                                            <Input type="date" {...field} value={formatDateForInput(field.value)} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Status</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value={EmploymentStatus.ACTIVE}>Active</SelectItem>
                                                <SelectItem value={EmploymentStatus.INACTIVE}>Inactive</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={createEmployee.isPending || updateEmployee.isPending}>
                                {createEmployee.isPending || updateEmployee.isPending ? "Saving..." : (selectedEmployee ? "Save Changes" : "Create Employee")}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

function formatDateForInput(date: string | Date): string {
    if (!date) return "";
    if (typeof date === "string") return date.split("T")[0];
    return date.toISOString().split("T")[0];
}
