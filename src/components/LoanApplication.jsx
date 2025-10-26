import { useState } from 'react'
import './LoanApplication.css'

const LoanApplication = ({ userData, onNavigate }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Loan Details
    loanType: '',
    loanAmount: '',
    loanTerm: '',
    purpose: '',
    
    // Step 2: Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    pincode: '',
    
    // Step 3: Employment Details
    employmentType: '',
    companyName: '',
    jobTitle: '',
    monthlyIncome: '',
    workExperience: '',
    
    // Step 4: Financial Information
    existingLoans: '',
    monthlyEmi: '',
    creditScore: userData.creditScore || 780,
    
    // Step 5: Documents
    documents: {
      aadhaar: null,
      panCard: null,
      salarySlip: null,
      bankStatement: null
    }
  })

  const [errors, setErrors] = useState({})

  // Loan types with icons and details
  const loanTypes = [
    { id: 'personal', name: 'Personal Loan', icon: '💼', interest: '10.5% - 15%' },
    { id: 'home', name: 'Home Loan', icon: '🏠', interest: '8.4% - 9.5%' },
    { id: 'car', name: 'Car Loan', icon: '🚗', interest: '7.5% - 9%' },
    { id: 'education', name: 'Education Loan', icon: '🎓', interest: '8.5% - 11%' },
    { id: 'business', name: 'Business Loan', icon: '💼', interest: '11% - 16%' }
  ]

  // Employment types
  const employmentTypes = [
    { id: 'salaried', name: 'Salaried' },
    { id: 'self-employed', name: 'Self Employed' },
    { id: 'business', name: 'Business Owner' },
    { id: 'freelancer', name: 'Freelancer' }
  ]

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  // Handle document upload
  const handleDocumentUpload = (docType, file) => {
    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docType]: file
      }
    }))
  }

  // Validation functions
  const validateStep1 = () => {
    const newErrors = {}
    if (!formData.loanType) newErrors.loanType = 'Please select a loan type'
    if (!formData.loanAmount || formData.loanAmount < 1000) newErrors.loanAmount = 'Please enter valid loan amount'
    if (!formData.loanTerm || formData.loanTerm < 1) newErrors.loanTerm = 'Please enter valid loan term'
    return newErrors
  }

  const validateStep2 = () => {
    const newErrors = {}
    if (!formData.firstName) newErrors.firstName = 'First name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    if (!formData.phone || formData.phone.length !== 10) newErrors.phone = 'Valid phone number is required'
    return newErrors
  }

  // Navigation between steps
  const nextStep = () => {
    let stepErrors = {}
    
    switch(currentStep) {
      case 1:
        stepErrors = validateStep1()
        break
      case 2:
        stepErrors = validateStep2()
        break
      default:
        break
    }

    if (Object.keys(stepErrors).length === 0) {
      setCurrentStep(prev => prev + 1)
      setErrors({})
    } else {
      setErrors(stepErrors)
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => prev - 1)
    setErrors({})
  }

  // Calculate EMI
  const calculateEMI = () => {
    if (!formData.loanAmount || !formData.loanTerm) return 0
    
    const principal = parseFloat(formData.loanAmount)
    const rate = 0.085 / 12 // Monthly interest rate (8.5% annual)
    const time = parseFloat(formData.loanTerm)
    
    const emi = (principal * rate * Math.pow(1 + rate, time)) / 
                (Math.pow(1 + rate, time) - 1)
    
    return emi.toFixed(2)
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send data to backend
    console.log('Form submitted:', formData)
    alert('Loan application submitted successfully! We will review your application.')
    onNavigate('dashboard')
  }

  // Render different steps
  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return <Step1LoanDetails />
      case 2:
        return <Step2PersonalInfo />
      case 3:
        return <Step3EmploymentDetails />
      case 4:
        return <Step4FinancialInfo />
      case 5:
        return <Step5Documents />
      default:
        return <Step1LoanDetails />
    }
  }

  // Step 1: Loan Details
  const Step1LoanDetails = () => (
    <div className="step-content">
      <h2 className="step-title">Choose Your Loan</h2>
      <p className="step-subtitle">Select the type of loan that fits your needs</p>
      
      <div className="loan-types-grid">
        {loanTypes.map(loan => (
          <div 
            key={loan.id}
            className={`loan-type-card ${formData.loanType === loan.id ? 'selected' : ''}`}
            onClick={() => handleInputChange('loanType', loan.id)}
          >
            <div className="loan-icon">{loan.icon}</div>
            <h3 className="loan-name">{loan.name}</h3>
            <p className="loan-interest">{loan.interest}</p>
          </div>
        ))}
      </div>
      
      {errors.loanType && <span className="error-message">{errors.loanType}</span>}

      <div className="loan-amount-section">
        <div className="form-group">
          <label>Loan Amount (₹)</label>
          <input
            type="number"
            value={formData.loanAmount}
            onChange={(e) => handleInputChange('loanAmount', e.target.value)}
            placeholder="Enter desired amount"
            min="1000"
            className={errors.loanAmount ? 'error' : ''}
          />
          {errors.loanAmount && <span className="error-message">{errors.loanAmount}</span>}
        </div>

        <div className="form-group">
          <label>Loan Term (Months)</label>
          <input
            type="number"
            value={formData.loanTerm}
            onChange={(e) => handleInputChange('loanTerm', e.target.value)}
            placeholder="Enter loan term"
            min="6"
            max="360"
            className={errors.loanTerm ? 'error' : ''}
          />
          {errors.loanTerm && <span className="error-message">{errors.loanTerm}</span>}
        </div>
      </div>

      {/* EMI Preview */}
      {formData.loanAmount && formData.loanTerm && (
        <div className="emi-preview">
          <h4>Estimated EMI: ₹{calculateEMI()}/month</h4>
          <p>Interest Rate: 8.5% per annum</p>
        </div>
      )}
    </div>
  )

  // Step 2: Personal Information
  const Step2PersonalInfo = () => (
    <div className="step-content">
      <h2 className="step-title">Personal Information</h2>
      <p className="step-subtitle">Tell us about yourself</p>
      
      <div className="form-grid">
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="Enter your first name"
            className={errors.firstName ? 'error' : ''}
          />
          {errors.firstName && <span className="error-message">{errors.firstName}</span>}
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Enter your last name"
          />
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter your email"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="Enter 10-digit phone number"
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
          />
        </div>

        <div className="form-group full-width">
          <label>Address</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            placeholder="Enter your complete address"
          />
        </div>

        <div className="form-group">
          <label>City</label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            placeholder="Enter your city"
          />
        </div>

        <div className="form-group">
          <label>Pincode</label>
          <input
            type="text"
            value={formData.pincode}
            onChange={(e) => handleInputChange('pincode', e.target.value)}
            placeholder="Enter pincode"
          />
        </div>
      </div>
    </div>
  )

  // Step 3: Employment Details (simplified for example)
  const Step3EmploymentDetails = () => (
    <div className="step-content">
      <h2 className="step-title">Employment Details</h2>
      <p className="step-subtitle">Tell us about your employment</p>
      
      <div className="employment-types">
        {employmentTypes.map(emp => (
          <div 
            key={emp.id}
            className={`employment-type-card ${formData.employmentType === emp.id ? 'selected' : ''}`}
            onClick={() => handleInputChange('employmentType', emp.id)}
          >
            {emp.name}
          </div>
        ))}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Monthly Income (₹)</label>
          <input
            type="number"
            value={formData.monthlyIncome}
            onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
            placeholder="Enter monthly income"
          />
        </div>

        <div className="form-group">
          <label>Work Experience (Years)</label>
          <input
            type="number"
            value={formData.workExperience}
            onChange={(e) => handleInputChange('workExperience', e.target.value)}
            placeholder="Years of experience"
          />
        </div>
      </div>
    </div>
  )

  // Step 4: Financial Information (simplified)
  const Step4FinancialInfo = () => (
    <div className="step-content">
      <h2 className="step-title">Financial Information</h2>
      <p className="step-subtitle">Help us understand your financial situation</p>
      
      <div className="credit-score-display">
        <div className="score-circle">
          <span className="score-value">{formData.creditScore}</span>
          <span className="score-label">Credit Score</span>
        </div>
        <p className="score-description">Excellent! You're eligible for best rates.</p>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Existing Loans (₹)</label>
          <input
            type="number"
            value={formData.existingLoans}
            onChange={(e) => handleInputChange('existingLoans', e.target.value)}
            placeholder="Total existing loans"
          />
        </div>

        <div className="form-group">
          <label>Monthly EMI (₹)</label>
          <input
            type="number"
            value={formData.monthlyEmi}
            onChange={(e) => handleInputChange('monthlyEmi', e.target.value)}
            placeholder="Current monthly EMI"
          />
        </div>
      </div>
    </div>
  )

  // Step 5: Documents Upload
  const Step5Documents = () => (
    <div className="step-content">
      <h2 className="step-title">Upload Documents</h2>
      <p className="step-subtitle">Please upload the required documents</p>
      
      <div className="documents-grid">
        <DocumentUpload 
          title="Aadhaar Card"
          type="aadhaar"
          file={formData.documents.aadhaar}
          onUpload={handleDocumentUpload}
        />
        <DocumentUpload 
          title="PAN Card"
          type="panCard"
          file={formData.documents.panCard}
          onUpload={handleDocumentUpload}
        />
        <DocumentUpload 
          title="Salary Slip"
          type="salarySlip"
          file={formData.documents.salarySlip}
          onUpload={handleDocumentUpload}
        />
        <DocumentUpload 
          title="Bank Statement"
          type="bankStatement"
          file={formData.documents.bankStatement}
          onUpload={handleDocumentUpload}
        />
      </div>
    </div>
  )

  // Document Upload Component
  const DocumentUpload = ({ title, type, file, onUpload }) => (
    <div className="document-upload">
      <h4>{title}</h4>
      <div 
        className={`upload-area ${file ? 'uploaded' : ''}`}
        onClick={() => document.getElementById(type).click()}
      >
        {file ? (
          <div className="upload-success">
            <span className="success-icon">✅</span>
            <p>File uploaded successfully</p>
            <span className="file-name">{file.name}</span>
          </div>
        ) : (
          <div className="upload-prompt">
            <span className="upload-icon">📄</span>
            <p>Click to upload {title}</p>
            <span className="upload-hint">PDF, JPG, PNG (Max 5MB)</span>
          </div>
        )}
      </div>
      <input
        id={type}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={(e) => onUpload(type, e.target.files[0])}
        style={{ display: 'none' }}
      />
    </div>
  )

  return (
    <div className="loan-application">
      {/* Header */}
      <div className="application-header">
        <button 
          className="back-button"
          onClick={() => onNavigate('dashboard')}
        >
          ← Back to Dashboard
        </button>
        <h1>Apply for Loan</h1>
        <p>Complete your application in just 5 simple steps</p>
      </div>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentStep / 5) * 100}%` }}
          ></div>
        </div>
        <div className="step-indicators">
          {[1, 2, 3, 4, 5].map(step => (
            <div 
              key={step}
              className={`step-indicator ${currentStep >= step ? 'active' : ''}`}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="step-labels">
          <span>Loan Details</span>
          <span>Personal Info</span>
          <span>Employment</span>
          <span>Financial</span>
          <span>Documents</span>
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="application-form">
        {renderStep()}

        {/* Navigation Buttons */}
        <div className="form-navigation">
          {currentStep > 1 && (
            <button type="button" className="nav-button prev" onClick={prevStep}>
              ← Previous
            </button>
          )}
          
          {currentStep < 5 ? (
            <button type="button" className="nav-button next" onClick={nextStep}>
              Next Step →
            </button>
          ) : (
            <button type="submit" className="nav-button submit">
              ✅ Submit Application
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default LoanApplication