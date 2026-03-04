"use client";

import { useParams, useRouter } from "next/navigation";
import { useEmployees, usePayrolls } from "@/hooks/use-payroll";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Briefcase, Calendar, Building, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function EmployeeDetailPage() {
    const { id } = useParams() as { id: string };
    const router = useRouter();
    const { data: employees, isLoading: empLoading } = useEmployees();
    const { data: payrolls, isLoading: payLoading } = usePayrolls();

    const employee = employees?.find((e) => e.id === id);
    const employeePayrolls = payrolls?.filter((p) => p.employeeId === id) || [];

    if (empLoading || payLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-10 w-40" />
                <Skeleton className="h-[400px] w-full" />
            </div>
        );
    }

    if (!employee) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh]">
                <h2 className="text-2xl font-bold">Employee Not Found</h2>
                <Button variant="link" onClick={() => router.back()}>Go Back</Button>
            </div>
        );
    }

    return (
        <>
            <SiteHeader title="Employee Details" />
            <div className="space-y-6">
                <Button variant="ghost" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to List
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="md:col-span-1">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                                <User className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <CardTitle>{employee.name}</CardTitle>
                                <CardDescription>{employee.nik}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 text-sm">
                                <Briefcase className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-muted-foreground">Position:</span>
                                <span>{employee.position}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Building className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-muted-foreground">Department:</span>
                                <span>{employee.department || "-"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-muted-foreground">Join Date:</span>
                                <span>{format(new Date(employee.joinDate), "dd MMMM yyyy")}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Badge variant={employee.status === "ACTIVE" ? "default" : "secondary"}>
                                    {employee.status}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Salary & Benefits</CardTitle>
                            <CardDescription>Current compensation details.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/10">
                                <div className="flex items-center gap-3">
                                    <DollarSign className="h-5 w-5 text-primary" />
                                    <span className="font-medium">Base Salary</span>
                                </div>
                                <span className="text-xl font-bold">
                                    {employee.salary
                                        ? `Rp ${employee.salary.baseSalary.toLocaleString("id-ID")}`
                                        : "Not Set"}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Payroll History</CardTitle>
                        <CardDescription>Recent payroll records for this employee.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Period</TableHead>
                                    <TableHead>Base Salary</TableHead>
                                    <TableHead>Allowances</TableHead>
                                    <TableHead>Deductions</TableHead>
                                    <TableHead>Net Salary</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {employeePayrolls.length > 0 ? (
                                    employeePayrolls.map((payroll) => (
                                        <TableRow key={payroll.id}>
                                            <TableCell className="font-medium">
                                                {format(new Date(payroll.periodYear, payroll.periodMonth - 1), "MMMM yyyy")}
                                            </TableCell>
                                            <TableCell>Rp {payroll.baseSalary.toLocaleString("id-ID")}</TableCell>
                                            <TableCell className="text-green-600">+ Rp {payroll.totalAllowance.toLocaleString("id-ID")}</TableCell>
                                            <TableCell className="text-red-600">- Rp {payroll.totalDeduction.toLocaleString("id-ID")}</TableCell>
                                            <TableCell className="font-bold text-primary">Rp {payroll.netSalary.toLocaleString("id-ID")}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                            No payroll history found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
