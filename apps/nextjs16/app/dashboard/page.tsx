import { SiteHeader } from "@/components/site-header"
import { PayrollStats } from "./_components/payroll-stats"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"

export default function Page() {
  return (
    <>
      <SiteHeader title="Payroll Dashboard" />

      <div className="space-y-6">
        <PayrollStats />

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <ChartAreaInteractive />
        </div>
      </div>
    </>
  )
}
