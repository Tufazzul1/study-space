import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { StudyDataProvider } from './context/StudyDataContext'
import { AppRoutes } from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <StudyDataProvider>
          <AppRoutes />
        </StudyDataProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
