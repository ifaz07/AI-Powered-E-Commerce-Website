import { SEARCH } from '../config/adminContent.js'
import { useNavCounts } from '../hooks/useNavCounts.js'
import AdminNav from './AdminNav.jsx'
import BrandLogo from './BrandLogo.jsx'
import Container from './Container.jsx'
import ProfileMenu from './ProfileMenu.jsx'
import SearchInput from './SearchInput.jsx'

// The top bar: brand, tabs, search and the signed-in person. Below 1800px the tabs move to a scrolling row under the bar.
function AdminHeader() {
  const counts = useNavCounts()

  return (
    <header className='sticky top-0 z-50 bg-page/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]'>
      <Container className='h-20 flex items-center justify-between gap-4'>
        <div className='flex items-center gap-3 shrink-0'>
          <BrandLogo />
          <span className='hidden sm:inline-block text-xs tracking-widest uppercase px-2 py-0.5 rounded-sm bg-neutral-soft text-muted'>Admin Console</span>
        </div>

        <AdminNav counts={counts} className='hidden min-[1800px]:flex h-20' />

        <div className='flex items-center gap-4 shrink-0'>
          <SearchInput label={SEARCH.placeholder} placeholder={SEARCH.placeholder} title={SEARCH.hint} disabled className='hidden md:block w-56 2xl:w-72' />
          <ProfileMenu />
        </div>
      </Container>

      <div className='min-[1800px]:hidden border-t border-line overflow-x-auto'>
        <Container>
          <AdminNav counts={counts} className='flex w-max h-12' />
        </Container>
      </div>
    </header>
  )
}

export default AdminHeader
