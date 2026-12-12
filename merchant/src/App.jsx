import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import MerchantLayout from './components/MerchantLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Login from './pages/Login.jsx'

const Overview = lazy(() => import('./pages/Overview.jsx'))
const Collection = lazy(() => import('./pages/Collection.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const Orders = lazy(() => import('./pages/Orders.jsx'))

// Every signed-in page is a lazy route inside the one layout, so the header and footer never reload.
function App() {
  return (
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route element={<MerchantLayout />}>
          <Route index element={<Overview />} />
          <Route path='collection' element={<Collection />} />
          <Route path='products' element={<Products />} />
          <Route path='orders' element={<Orders />} />
        </Route>
      </Route>
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
