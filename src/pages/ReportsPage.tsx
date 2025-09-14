import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCardSkeleton, TableRowSkeleton, ChartSkeleton } from '@/components/ui/skeleton'

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground mt-2">
          Monthly tactical reports, quarterly reviews, and performance analytics
        </p>
      </div>

      {/* Report Overview */}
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
        {/* Monthly Reports Status */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Report Status</CardTitle>
            <CardDescription>Team submission and approval status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <TableRowSkeleton columns={4} />
              <TableRowSkeleton columns={4} />
              <TableRowSkeleton columns={4} />
              <TableRowSkeleton columns={4} />
              <TableRowSkeleton columns={4} />
            </div>
          </CardContent>
        </Card>

        {/* Performance Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Analytics</CardTitle>
            <CardDescription>Department and individual performance trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartSkeleton height="h-64" />
          </CardContent>
        </Card>
      </div>

      {/* Quarterly Review Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Quarterly Review Schedule</CardTitle>
          <CardDescription>Upcoming and completed quarterly reviews</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <TableRowSkeleton columns={5} />
            <TableRowSkeleton columns={5} />
            <TableRowSkeleton columns={5} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}