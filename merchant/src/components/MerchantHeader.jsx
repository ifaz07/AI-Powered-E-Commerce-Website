import { STUDIO_NAME } from '../config/merchantContent.js'
import BrandLogo from './BrandLogo.jsx'
import Container from './Container.jsx'
import MerchantNav from './MerchantNav.jsx'
import ProfileMenu from './ProfileMenu.jsx'

// The top bar: brand, tabs and the signed-in person. Below 1024px the tabs move to a row under the bar.
function MerchantHeader() {
  return (
    <header className='sticky top-0 z-50 bg-page/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]'>
      <Container className='h-20 flex items-center justify-between gap-4'>
        <div className='flex items-center gap-3 shrink-0'>
          <BrandLogo />
          <span className='hidden sm:inline-block text-xs tracking-widest uppercase px-2 py-0.5 rounded-sm bg-neutral-soft text-muted'>{STUDIO_NAME}</span>
        </div>

        <MerchantNav className='hidden lg:flex h-20' />

        <ProfileMenu />
      </Container>

      <div className='lg:hidden border-t border-line overflow-x-auto'>
        <Container>
          <MerchantNav className='flex w-max h-12' />
        </Container>
      </div>
    </header>
  )
}

export default MerchantHeader
