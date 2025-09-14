import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCardSkeleton, TableRowSkeleton, ChartSkeleton } from '@/components/ui/skeleton'
import { Trophy, Target, Star, Award } from 'lucide-react'

export default function ArcadePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Trophy className="h-8 w-8 text-yellow-500" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Arcade</h1>
          <p className="text-muted-foreground mt-2">
            Gamification, achievements, and team competitions
          </p>
        </div>
      </div>

      {/* Arcade Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Points</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <StatsCardSkeleton />
        </Card>
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Rank</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <StatsCardSkeleton />
        </Card>
        <Card className="border-green-200 bg-green-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-green-600" />
          </CardHeader>
          <StatsCardSkeleton />
        </Card>
        <Card className="border-purple-200 bg-purple-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Streak</CardTitle>
            <Trophy className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <StatsCardSkeleton />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>Top performers this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
              <TableRowSkeleton columns={3} />
            </div>
          </CardContent>
        </Card>

        {/* Achievement Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Achievement Progress</CardTitle>
            <CardDescription>Your current challenges and badges</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <StatsCardSkeleton />
              <StatsCardSkeleton />
              <StatsCardSkeleton />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Competitions */}
      <Card>
        <CardHeader>
          <CardTitle>Team Competitions</CardTitle>
          <CardDescription>Department vs department challenges</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartSkeleton height="h-48" />
        </CardContent>
      </Card>
    </div>
  )
}