"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Pencil } from "lucide-react";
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
import { useEmployees } from "@/hooks/use-payroll";
import { Employee, Salary } from "@/types/payroll";
import { SalaryModal } from "./_components/salary-modal";
import { Skeleton } from "@/components/ui/skeleton";

export default function SalariesPage() {
    const { data: employees, isLoading } = useEmployees();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSalary, setSelectedSalary] = useState<(Partial<Salary> & { employeeId: string; employee?: { name: string } }) | null>(null);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    const handleEdit = (employee: Employee) => {
        setSelectedSalary({
            id: employee.salary?.id,
            employeeId: employee.id,
            baseSalary: employee.salary?.baseSalary || 0,
            employee: { name: employee.name }
        });
        setIsModalOpen(true);
    };

    const columns: ColumnDef<any>[] = [
        {
            id: "employee_name",
            accessorKey: "name",
            header: "Employee Name",
        },
        {
            accessorKey: "position",
            header: "Position",
        },
        {
            accessorKey: "salary.baseSalary",
            header: "Base Salary",
            cell: ({ row }: { row: any }) => {
                const salary = row.original.salary?.baseSalary;
                return salary ? `Rp ${salary.toLocaleString("id-ID")}` : <span className="text-muted-foreground italic">Not Set</span>;
            },
        },
        {
            id: "actions",
            cell: ({ row }: { row: any }) => (
                <Button variant="ghost" size="sm" onClick={() => handleEdit(row.original as any)}>
                    <Pencil className="h-4 w-4 mr-2" /> {row.original.salary ? "Edit Salary" : "Set Salary"}
                </Button>
            ),
        },
    ];

    const table = useReactTable({
        data: employees || [],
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
            <SiteHeader title="Salary Management" />
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Base Salaries</CardTitle>
                        <CardDescription>View and manage employee base salaries.</CardDescription>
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
                        <div className="rounded-md border">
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

            <SalaryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedSalary={selectedSalary}
            />
        </>
    );
}
