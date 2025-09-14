import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCardSkeleton, TableRowSkeleton, ChartSkeleton } from '@/components/ui/skeleton'

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Finance</h1>
        <p className="text-muted-foreground mt-2">
          Financial overview, payments, and compliance management
        </p>
      </div>

      {/* Finance KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <StatsCardSkeleton />
        </Card>
        <Card>
          <StatsCardSkeleton />
        </Card>
        <Card>
          <StatsCardSkeleton />
        </Card>
        <Card>
          <StatsCardSkeleton />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
            <CardDescription>Monthly revenue and projections</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartSkeleton height="h-64" />
          </CardContent>
        </Card>

        {/* Payment Status */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Status</CardTitle>
            <CardDescription>Outstanding and upcoming payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Dashboard</CardTitle>
          <CardDescription>GST filing, books closure, and regulatory compliance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}