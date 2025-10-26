import { useState, useEffect } from 'react'
import './Dashboard.css'

const Dashboard = ({ userData, onNavigate }) => {
  const [stats, setStats] = useState({
    totalBalance: 0,
    monthlyIncome: 0,
    monthlyExpense: 0,
    creditScore: 0
  })

  const [recentTransactions, setRecentTransactions] = useState([])
  const [loanApplications, setLoanApplications] = useState([])

  // Initialize with animation
  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setStats({
        totalBalance: 50000,
        monthlyIncome: 7500,
        monthlyExpense: 4500,
        creditScore: 780
      })

      setRecentTransactions([
        { id: 1, type: 'credit', amount: 5000, description: 'Salary', date: '2024-01-15', icon: '💰' },
        { id: 2, type: 'debit', amount: 1500, description: 'Rent Payment', date: '2024-01-10', icon: '🏠' },
        { id: 3, type: 'debit', amount: 300, description: 'Groceries', date: '2024-01-08', icon: '🛒' },
        { id: 4, type: 'credit', amount: 2000, description: 'Freelance Work', date: '2024-01-05', icon: '💼' }
      ])

      setLoanApplications([
        { id: 1, type: 'Personal Loan', amount: 15000, status: 'approved', progress: 100, date: '2024-01-12' },
        { id: 2, type: 'Home Loan', amount: 200000, status: 'pending', progress: 60, date: '2024-01-15' },
        { id: 3, type: 'Car Loan', amount: 30000, status: 'processing', progress: 30, date: '2024-01-18' }
      ])
    }, 500)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#10b981'
      case 'pending': return '#f59e0b'
      case 'processing': return '#3b82f6'
      default: return '#6b7280'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Approved'
      case 'pending': return 'Under Review'
      case 'processing': return 'Processing'
      default: return 'Unknown'
    }
  }

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Welcome back, <span className="user-name">{userData.name}</span>! 👋
          </h1>
          <p className="welcome-subtitle">
            Here's your financial overview for today
          </p>
        </div>
        <button 
          className="apply-loan-btn"
          onClick={() => onNavigate('loan-application')}
        >
          🚀 Apply for Loan
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3 className="stat-title">Total Balance</h3>
            <p className="stat-value">${stats.totalBalance.toLocaleString()}</p>
            <p className="stat-trend positive">+2.5% from last month</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3 className="stat-title">Monthly Income</h3>
            <p className="stat-value">${stats.monthlyIncome.toLocaleString()}</p>
            <p className="stat-trend positive">+5% increase</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📉</div>
          <div className="stat-content">
            <h3 className="stat-title">Monthly Expense</h3>
            <p className="stat-value">${stats.monthlyExpense.toLocaleString()}</p>
            <p className="stat-trend negative">-3% decrease</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3 className="stat-title">Credit Score</h3>
            <p className="stat-value">{stats.creditScore}</p>
            <p className="stat-trend positive">Excellent</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Loan Applications Section */}
        <div className="dashboard-card loan-applications">
          <div className="card-header">
            <h2 className="card-title">📋 Loan Applications</h2>
            <button 
              className="view-all-btn"
              onClick={() => onNavigate('loan-application')}
            >
              View All
            </button>
          </div>
          <div className="applications-list">
            {loanApplications.map(application => (
              <div key={application.id} className="application-item">
                <div className="application-info">
                  <h4 className="application-type">{application.type}</h4>
                  <p className="application-amount">${application.amount.toLocaleString()}</p>
                </div>
                <div className="application-status">
                  <div className="status-badge" style={{ backgroundColor: getStatusColor(application.status) }}>
                    {getStatusText(application.status)}
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${application.progress}%`,
                        backgroundColor: getStatusColor(application.status)
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="dashboard-card recent-transactions">
          <div className="card-header">
            <h2 className="card-title">💳 Recent Transactions</h2>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="transactions-list">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="transaction-item">
                <div className="transaction-icon">{transaction.icon}</div>
                <div className="transaction-details">
                  <h4 className="transaction-description">{transaction.description}</h4>
                  <p className="transaction-date">{transaction.date}</p>
                </div>
                <div className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'credit' ? '+' : '-'}${transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card quick-actions">
          <div className="card-header">
            <h2 className="card-title">⚡ Quick Actions</h2>
          </div>
          <div className="actions-grid">
            <button 
              className="action-btn"
              onClick={() => onNavigate('loan-application')}
            >
              <span className="action-icon">🏠</span>
              <span className="action-text">Apply for Loan</span>
            </button>
            <button 
              className="action-btn"
              onClick={() => onNavigate('emi-calculator')}
            >
              <span className="action-icon">📊</span>
              <span className="action-text">EMI Calculator</span>
            </button>
            <button className="action-btn">
              <span className="action-icon">📄</span>
              <span className="action-text">Documents</span>
            </button>
            <button className="action-btn">
              <span className="action-icon">🔄</span>
              <span className="action-text">Transfer Money</span>
            </button>
          </div>
        </div>

        {/* Credit Score Widget */}
        <div className="dashboard-card credit-score">
          <div className="card-header">
            <h2 className="card-title">⭐ Credit Score</h2>
          </div>
          <div className="score-circle">
            <div className="circle-progress">
              <span className="score-number">{stats.creditScore}</span>
            </div>
          </div>
          <div className="score-info">
            <p className="score-label">Excellent Score</p>
            <p className="score-description">You're eligible for premium loan rates</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard