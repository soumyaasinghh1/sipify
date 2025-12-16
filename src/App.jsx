import { useState } from 'react'
import LandingPage from './components/LandingPage'
import DemoPlayground from './components/DemoPlayground'
import LoginPage from './components/LoginPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  const renderPage = () => {
    switch(currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onNavigateToDemo={() => setCurrentPage('demo')}
            onNavigateToLogin={() => setCurrentPage('login')}
          />
        )
      case 'demo':
        return (
          <DemoPlayground 
            onNavigateBack={() => setCurrentPage('landing')}
          />
        )
      case 'login':
        return (
          <LoginPage 
            onNavigateBack={() => setCurrentPage('landing')}
          />
        )
      default:
        return (
          <LandingPage 
            onNavigateToDemo={() => setCurrentPage('demo')}
            onNavigateToLogin={() => setCurrentPage('login')}
          />
        )
    }
  }

  return <div className="App">{renderPage()}</div>
}

export default App
