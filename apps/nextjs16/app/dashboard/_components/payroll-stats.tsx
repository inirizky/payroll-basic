"use client";

import { useEmployees, usePayrolls } from "@/hooks/use-payroll";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconUsers, IconCurrencyDollar, IconTrendingUp, IconBriefcase, IconReceipt } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";

export function PayrollStats() {
    const { data: employees, isLoading: empLoading } = useEmployees();
    const { data: payrolls, isLoading: payLoading } = usePayrolls();

    if (empLoading || payLoading) {
        return (
            <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-40 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    const totalEmployees = employees?.length || 0;
    const activeEmployees = employees?.filter(e => e.status === 'ACTIVE').length || 0;

    // Get latest payroll period data
    const latestPayrolls = (payrolls && payrolls.length > 0) ? payrolls.filter(p => {
        const latest = payrolls.reduce((a, b) => (
            a.periodYear > b.periodYear || (a.periodYear === b.periodYear && a.periodMonth > b.periodMonth)
        ) ? a : b);
        return p.periodMonth === latest?.periodMonth && p.periodYear === latest?.periodYear;
    }) : [];

    const totalMonthlyPayroll = latestPayrolls.reduce((sum, p) => sum + p.netSalary, 0);
    const totalAllowances = latestPayrolls.reduce((sum, p) => sum + p.totalAllowance, 0);

    return (
        <div className="grid grid-cols-1 gap-4 *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>Total Employees</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        {totalEmployees}
                    </CardTitle>
                    <CardAction>
                        <IconUsers className="text-primary opacity-50" />
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        {activeEmployees} Active Employees
                    </div>
                    <div className="text-muted-foreground">Across all departments</div>
                </CardFooter>
            </Card>

            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>Total Monthly Payroll</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        Rp {totalMonthlyPayroll.toLocaleString("id-ID")}
                    </CardTitle>
                    <CardAction>
                        <IconCurrencyDollar className="text-primary opacity-50" />
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Latest Period
                    </div>
                    <div className="text-muted-foreground">Based on generated payrolls</div>
                </CardFooter>
            </Card>

            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>Total Allowances</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        Rp {totalAllowances.toLocaleString("id-ID")}
                    </CardTitle>
                    <CardAction>
                        <IconTrendingUp className="text-green-500 opacity-50" />
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Bonuses & Benefits
                    </div>
                    <div className="text-muted-foreground">Distributed this month</div>
                </CardFooter>
            </Card>

            <Card className="@container/card">
                <CardHeader>
                    <CardDescription>Upcoming Payroll</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                        {totalEmployees - latestPayrolls.length} Pending
                    </CardTitle>
                    <CardAction>
                        <IconReceipt className="text-primary opacity-50" />
                    </CardAction>
                </CardHeader>
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Generation required
                    </div>
                    <div className="text-muted-foreground">For next cycle</div>
                </CardFooter>
            </Card>
        </div>
    );
}
