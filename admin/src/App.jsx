import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/AdminLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Login from './pages/Login.jsx'

const Overview = lazy(() => import('./pages/Overview.jsx'))
const Merchants = lazy(() => import('./pages/Merchants.jsx'))
const Applications = lazy(() => import('./pages/Applications.jsx'))
const Orders = lazy(() => import('./pages/Orders.jsx'))
const Customers = lazy(() => import('./pages/Customers.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))

// Every signed-in page is a lazy route inside the one layout, so the header and footer never reload.
function App() {
  return (
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Overview />} />
          <Route path='merchants' element={<Merchants />} />
          <Route path='applications' element={<Applications />} />
          <Route path='orders' element={<Orders />} />
          <Route path='customers' element={<Customers />} />
          <Route path='settings' element={<Settings />} />
        </Route>
      </Route>
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
