import { createClient } from '@supabase/supabase-js'

// This script seeds the database with sample data for development

const supabaseUrl = process.env.VITE_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!
const supabase = createClient(supabaseUrl, supabaseServiceKey)

const sampleEmployees = [
  {
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@pioneer.com',
    phone: '+91 9876543210',
  },
  {
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@pioneer.com',
    phone: '+91 9876543211',
  },
  {
    first_name: 'Mike',
    last_name: 'Johnson',
    email: 'mike.johnson@pioneer.com',
    phone: '+91 9876543212',
  },
  {
    first_name: 'Sarah',
    last_name: 'Wilson',
    email: 'sarah.wilson@pioneer.com',
    phone: '+91 9876543213',
  },
  {
    first_name: 'David',
    last_name: 'Brown',
    email: 'david.brown@pioneer.com',
    phone: '+91 9876543214',
  },
]

const sampleClients = [
  {
    name: 'TechCorp Solutions',
    email: 'contact@techcorp.com',
    phone: '+91 9876543220',
    company: 'TechCorp Solutions',
    industry: 'Technology',
  },
  {
    name: 'Green Energy Ltd',
    email: 'info@greenenergy.com',
    phone: '+91 9876543221',
    company: 'Green Energy Ltd',
    industry: 'Renewable Energy',
  },
  {
    name: 'Fashion Forward',
    email: 'hello@fashionforward.com',
    phone: '+91 9876543222',
    company: 'Fashion Forward',
    industry: 'Fashion & Retail',
  },
  {
    name: 'Local Restaurant Chain',
    email: 'marketing@localchain.com',
    phone: '+91 9876543223',
    company: 'Local Restaurant Chain',
    industry: 'Food & Beverage',
  },
]

const sampleLeads = [
  {
    name: 'Digital Marketing Campaign',
    email: 'founder@startupxyz.com',
    phone: '+91 9876543230',
    company: 'StartupXYZ',
    status: 'qualified',
    source: 'Website',
    value: 250000,
  },
  {
    name: 'Brand Identity Package',
    email: 'owner@localbusiness.com',
    phone: '+91 9876543231',
    company: 'LocalBusiness',
    status: 'proposal',
    source: 'Referral',
    value: 150000,
  },
  {
    name: 'Website Redesign',
    email: 'manager@ecommerce.com',
    phone: '+91 9876543232',
    company: 'E-commerce Store',
    status: 'negotiation',
    source: 'Cold Outreach',
    value: 300000,
  },
  {
    name: 'Social Media Management',
    email: 'ceo@fintech.com',
    phone: '+91 9876543233',
    company: 'FinTech Startup',
    status: 'contacted',
    source: 'LinkedIn',
    value: 180000,
  },
]

const sampleProjects = [
  {
    name: 'TechCorp Rebranding',
    description: 'Complete brand identity redesign and implementation',
    status: 'active',
    start_date: '2024-01-01',
    budget: 500000,
  },
  {
    name: 'Green Energy Website',
    description: 'New website development with CMS',
    status: 'active',
    start_date: '2024-01-15',
    budget: 300000,
  },
  {
    name: 'Fashion Forward Campaign',
    description: 'Seasonal marketing campaign across all channels',
    status: 'completed',
    start_date: '2023-12-01',
    end_date: '2024-01-31',
    budget: 200000,
  },
]

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...')

    // Get department and role IDs
    const { data: departments } = await supabase.from('departments').select('id, name')
    const { data: roles } = await supabase.from('roles').select('id, name')

    if (!departments || !roles) {
      throw new Error('Please run the initial schema migration first')
    }

    // Seed employees
    console.log('👥 Seeding employees...')
    const employeesToInsert = sampleEmployees.map((emp, index) => ({
      ...emp,
      department_id: departments[index % departments.length].id,
      role_id: roles[(index % roles.length) + 1].id, // Skip Super Admin role
    }))

    const { data: insertedEmployees, error: employeeError } = await supabase
      .from('employees')
      .insert(employeesToInsert)
      .select()

    if (employeeError) throw employeeError
    console.log(`✅ Inserted ${insertedEmployees.length} employees`)

    // Seed clients
    console.log('🏢 Seeding clients...')
    const { data: insertedClients, error: clientError } = await supabase
      .from('clients')
      .insert(sampleClients)
      .select()

    if (clientError) throw clientError
    console.log(`✅ Inserted ${insertedClients.length} clients`)

    // Seed projects
    console.log('📋 Seeding projects...')
    const projectsToInsert = sampleProjects.map((project, index) => ({
      ...project,
      client_id: insertedClients[index % insertedClients.length].id,
    }))

    const { data: insertedProjects, error: projectError } = await supabase
      .from('projects')
      .insert(projectsToInsert)
      .select()

    if (projectError) throw projectError
    console.log(`✅ Inserted ${insertedProjects.length} projects`)

    // Seed leads
    console.log('🎯 Seeding leads...')
    const leadsToInsert = sampleLeads.map((lead, index) => ({
      ...lead,
      assigned_to: insertedEmployees[index % insertedEmployees.length].id,
    }))

    const { data: insertedLeads, error: leadError } = await supabase
      .from('leads')
      .insert(leadsToInsert)
      .select()

    if (leadError) throw leadError
    console.log(`✅ Inserted ${insertedLeads.length} leads`)

    console.log('🌱 Database seeding completed successfully!')
    console.log('📊 Summary:')
    console.log(`   - ${insertedEmployees.length} employees`)
    console.log(`   - ${insertedClients.length} clients`)
    console.log(`   - ${insertedProjects.length} projects`)
    console.log(`   - ${insertedLeads.length} leads`)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

// Run the seeding script
if (process.argv.includes('--run')) {
  seedDatabase()
}

export default seedDatabase