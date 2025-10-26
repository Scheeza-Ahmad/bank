import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import LoanApplication from './components/LoanApplication'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [isLoading, setIsLoading] = useState(true)
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    accountNumber: 'XXXX-1234',
    creditScore: 780,
    totalBalance: 50000,
    monthlyIncome: 7500,
    monthlyExpense: 4500,
    activeLoans: 2,
    joinedDate: '2023-01-15'
  })

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    
    return () => clearTimeout(timer)
  }, [])

  // Handle navigation between pages
  const handleNavigation = (view) => {
    setIsLoading(true)
    setTimeout(() => {
      setCurrentView(view)
      setIsLoading(false)
      
      // Scroll to top on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 500)
  }

  // Handle user data updates (for loan application)
  const updateUserData = (newData) => {
    setUserData(prev => ({ ...prev, ...newData }))
  }

  // Render current view component
  const renderCurrentView = () => {
    switch(currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            userData={userData}
            onNavigate={handleNavigation}
          />
        )
      
      case 'loan-application':
        return (
          <LoanApplication 
            userData={userData}
            onNavigate={handleNavigation}
            onUpdateUserData={updateUserData}
          />
        )
      
      default:
        return (
          <Dashboard 
            userData={userData}
            onNavigate={handleNavigation}
          />
        )
    }
  }

  // Loading Screen
  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-logo">
            <div className="logo-icon">🏦</div>
            <span className="logo-text">QuickLoan Pro</span>
          </div>
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading your banking experience...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="App">
      {/* Navigation Bar */}
      <Navbar 
        currentView={currentView}
        onNavigate={handleNavigation}
        userData={userData}
      />
      
      {/* Main Content Area */}
      <main className="main-content">
        {renderCurrentView()}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App