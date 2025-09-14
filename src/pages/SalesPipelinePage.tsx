import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlusCircle, Search, DollarSign, Calendar } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

// Sample data
const leads = [
  {
    id: '1',
    name: 'Digital Marketing Campaign',
    company: 'StartupXYZ',
    email: 'founder@startupxyz.com',
    value: 250000,
    status: 'qualified',
    created_at: '2024-01-15',
  },
  {
    id: '2',
    name: 'Brand Identity Package',
    company: 'LocalBusiness',
    email: 'owner@localbusiness.com',
    value: 150000,
    status: 'proposal',
    created_at: '2024-01-20',
  },
  {
    id: '3',
    name: 'Website Redesign',
    company: 'E-commerce Store',
    email: 'manager@ecommerce.com',
    value: 300000,
    status: 'negotiation',
    created_at: '2024-01-25',
  },
]

const statusColumns = [
  { status: 'new', title: 'New Leads', color: 'bg-gray-100' },
  { status: 'contacted', title: 'Contacted', color: 'bg-blue-100' },
  { status: 'qualified', title: 'Qualified', color: 'bg-yellow-100' },
  { status: 'proposal', title: 'Proposal Sent', color: 'bg-orange-100' },
  { status: 'negotiation', title: 'Negotiation', color: 'bg-purple-100' },
  { status: 'closed-won', title: 'Closed Won', color: 'bg-green-100' },
]

const getStatusColor = (status: string) => {
  const colors = {
    new: 'bg-gray-500',
    contacted: 'bg-blue-500',
    qualified: 'bg-yellow-500',
    proposal: 'bg-orange-500',
    negotiation: 'bg-purple-500',
    'closed-won': 'bg-green-500',
    'closed-lost': 'bg-red-500',
  }
  return colors[status as keyof typeof colors] || 'bg-gray-500'
}

export default function SalesPipelinePage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLeads = leads.filter(
    lead =>
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getLeadsByStatus = (status: string) => {
    return filteredLeads.filter(lead => lead.status === status)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Pipeline</h1>
          <p className="text-muted-foreground mt-2">
            Track and manage your sales opportunities
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search leads..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Pipeline Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pipeline Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(700000)}</div>
            <p className="text-xs text-muted-foreground">Across all active leads</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leads.length}</div>
            <p className="text-xs text-muted-foreground">Currently in pipeline</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 overflow-x-auto">
        {statusColumns.map(column => (
          <div key={column.status} className="min-w-80">
            <div className={`p-4 rounded-lg ${column.color} mb-4`}>
              <h3 className="font-semibold text-sm">{column.title}</h3>
              <p className="text-xs text-muted-foreground">
                {getLeadsByStatus(column.status).length} leads
              </p>
            </div>
            <div className="space-y-3">
              {getLeadsByStatus(column.status).map(lead => (
                <Card key={lead.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{lead.name}</CardTitle>
                    <CardDescription className="text-xs">{lead.company}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {formatCurrency(lead.value)}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-white ${getStatusColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(lead.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}