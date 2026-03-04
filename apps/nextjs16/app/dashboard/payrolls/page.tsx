"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Calculator, Trash } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    getPaginationRowModel,
    getFilteredRowModel,
    ColumnFiltersState,
    ColumnDef,
} from "@tanstack/react-table";
import { usePayrolls, useDeletePayroll } from "@/hooks/use-payroll";
import { PayrollModal } from "./_components/payroll-modal";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function PayrollsPage() {
    const { data: payrolls, isLoading } = usePayrolls();
    const deletePayroll = useDeletePayroll();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this payroll?")) {
            deletePayroll.mutate(id);
        }
    };

    const columns: ColumnDef<any>[] = [
        {
            id: "employee_name",
            accessorKey: "employee.name",
            header: "Employee Name",
        },
        {
            accessorKey: "periodMonth",
            header: "Period",
            cell: ({ row }: { row: any }) => {
                const { periodMonth, periodYear } = row.original;
                const date = new Date(periodYear, periodMonth - 1);
                return format(date, "MMMM yyyy");
            },
        },
        {
            accessorKey: "baseSalary",
            header: "Base Salary",
            cell: ({ row }: { row: any }) => `Rp ${(row.getValue("baseSalary") as number).toLocaleString("id-ID")}`,
        },
        {
            accessorKey: "totalAllowance",
            header: "Allowance",
            cell: ({ row }: { row: any }) => (
                <span className="text-green-600 font-medium">
                    + Rp {(row.getValue("totalAllowance") as number).toLocaleString("id-ID")}
                </span>
            ),
        },
        {
            accessorKey: "totalDeduction",
            header: "Deduction",
            cell: ({ row }: { row: any }) => (
                <span className="text-red-600 font-medium">
                    - Rp {(row.getValue("totalDeduction") as number).toLocaleString("id-ID")}
                </span>
            ),
        },
        {
            accessorKey: "netSalary",
            header: "Net Salary",
            cell: ({ row }: { row: any }) => (
                <span className="font-bold text-primary">
                    Rp {(row.getValue("netSalary") as number).toLocaleString("id-ID")}
                </span>
            ),
        },
        {
            id: "actions",
            cell: ({ row }: { row: any }) => (
                <Button variant="ghost" size="icon" onClick={() => handleDelete((row.original as any).id)}>
                    <Trash className="h-4 w-4 text-destructive" />
                </Button>
            ),
        },
    ];

    const table = useReactTable({
        data: payrolls || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnFiltersChange: setColumnFilters,
        state: {
            columnFilters,
        },
    });

    return (
        <>
            <SiteHeader title="Payroll Management" />
            <div className="space-y-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <div>
                            <CardTitle>Payrolls</CardTitle>
                            <CardDescription>View and manage generated payroll records.</CardDescription>
                        </div>
                        <Button onClick={() => setIsModalOpen(true)}>
                            <Calculator className="mr-2 h-4 w-4" /> Generate Payroll
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center py-4">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Filter by employee name..."
                                    value={(table.getColumn("employee_name")?.getFilterValue() as string) ?? ""}
                                    onChange={(event) =>
                                        table.getColumn("employee_name")?.setFilterValue(event.target.value)
                                    }
                                    className="pl-8"
                                />
                            </div>
                        </div>
                        <div className="rounded-md border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    {table.getHeaderGroups().map((headerGroup) => (
                                        <TableRow key={headerGroup.id}>
                                            {headerGroup.headers.map((header) => (
                                                <TableHead key={header.id}>
                                                    {header.isPlaceholder
                                                        ? null
                                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                                </TableHead>
                                            ))}
                                        </TableRow>
                                    ))}
                                </TableHeader>
                                <TableBody>
                                    {isLoading ? (
                                        Array.from({ length: 5 }).map((_, i) => (
                                            <TableRow key={i}>
                                                {columns.map((_, j) => (
                                                    <TableCell key={j}><Skeleton className="h-6 w-full" /></TableCell>
                                                ))}
                                            </TableRow>
                                        ))
                                    ) : table.getRowModel().rows?.length ? (
                                        table.getRowModel().rows.map((row) => (
                                            <TableRow key={row.id}>
                                                {row.getVisibleCells().map((cell) => (
                                                    <TableCell key={cell.id}>
                                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                                No results.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <PayrollModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
