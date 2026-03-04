"use client";

import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { Salary } from "@/types/payroll";
import { useSaveSalary } from "@/hooks/use-payroll";

const salarySchema = z.object({
    baseSalary: z.number().min(0, "Salary must be at least 0"),
});

type SalaryFormValues = z.infer<typeof salarySchema>;

interface SalaryModalProps {
    isOpen: boolean;
    onClose: () => void;
    selectedSalary: (Partial<Salary> & { employeeId: string; employee?: { name: string } }) | null;
}

export function SalaryModal({ isOpen, onClose, selectedSalary }: SalaryModalProps) {
    const saveSalary = useSaveSalary();

    const form = useForm<SalaryFormValues>({
        resolver: zodResolver(salarySchema),
        defaultValues: {
            baseSalary: 0,
        },
    });

    const { reset, handleSubmit, control } = form;

    useEffect(() => {
        if (selectedSalary && isOpen) {
            reset({
                baseSalary: selectedSalary.baseSalary || 0,
            });
        }
    }, [selectedSalary, reset, isOpen]);

    const onSubmit: SubmitHandler<SalaryFormValues> = (values) => {
        if (selectedSalary) {
            saveSalary.mutate(
                {
                    id: selectedSalary.id,
                    employeeId: selectedSalary.employeeId,
                    baseSalary: values.baseSalary
                },
                {
                    onSuccess: () => {
                        onClose();
                    },
                }
            );
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{selectedSalary?.id ? "Update Base Salary" : "Set Base Salary"}</DialogTitle>
                    <p className="text-sm text-muted-foreground">
                        Employee: {selectedSalary?.employee?.name || "Employee"}
                    </p>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={control}
                            name="baseSalary"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Base Salary (Rp)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <Button type="submit" disabled={saveSalary.isPending}>
                                Save Changes
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
