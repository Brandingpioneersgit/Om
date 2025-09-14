import { Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { AuthProvider } from '@/services/auth'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import PeoplePage from '@/pages/PeoplePage'
import ClientPage from '@/pages/ClientPage'
import SalesPage from '@/pages/SalesPage'
import FinancePage from '@/pages/FinancePage'
import ReportsPage from '@/pages/ReportsPage'
import ArcadePage from '@/pages/ArcadePage'
import Layout from '@/components/Layout'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/people" element={<PeoplePage />} />
                <Route path="/clients" element={<ClientPage />} />
                <Route path="/sales" element={<SalesPage />} />
                <Route path="/finance" element={<FinancePage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/arcade" element={<ArcadePage />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
      <Toaster />
    </AuthProvider>
  )
}

export default App