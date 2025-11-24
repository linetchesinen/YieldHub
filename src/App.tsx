import { BrowserRouter } from 'react-router'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import AppRoutes from './routes/AppRoutes'

function App() {

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-primary/10 via-accent/5 to-soil/10 text-foreground transition-colors duration-300">
          <AppRoutes />
        </div>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
