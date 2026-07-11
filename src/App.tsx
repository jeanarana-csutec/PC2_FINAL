import { BrowserRouter, Navigate, Route,Routes } from "react-router-dom"
import ProtectedRoute from "./routes/ProtectedRoutes"
import Login from "./pages/LoginPage"
import Register from "./pages/RegisterPage"
import Dashboard from "./pages/DashboardPage"
import AuthContextProvider from "./context/AuthContextProvider"

function App() {

  return (
    <BrowserRouter>
    <AuthContextProvider>
      <Routes>
        <Route path = "/" element = {<Navigate to="/login" replace />}/>
        <Route path ="/login" element = {<Login />}/>
        <Route path ="/register" element = {<Register />}/>
        <Route path ="/dashboard" element = {<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
      </Routes>
    </AuthContextProvider>
    </BrowserRouter>
  )
}

export default App
