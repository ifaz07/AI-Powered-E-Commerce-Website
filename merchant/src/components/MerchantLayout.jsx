import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import MerchantFooter from './MerchantFooter.jsx'
import MerchantHeader from './MerchantHeader.jsx'
import PageLoader from './PageLoader.jsx'

// Layout route for every signed-in page. The header and footer stay put; only the page fades in.
function MerchantLayout() {
  const { pathname } = useLocation()

  return (
    <div className='min-h-screen flex flex-col'>
      <MerchantHeader />
      <Container as='main' className='flex-1 flex flex-col py-10 lg:py-14'>
        <div key={pathname} className='page-enter flex-1 flex flex-col'>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </Container>
      <MerchantFooter />
    </div>
  )
}

export default MerchantLayout
