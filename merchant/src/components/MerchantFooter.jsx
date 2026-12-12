import { FOOTER_TEXT } from '../config/merchantContent.js'
import Container from './Container.jsx'

function MerchantFooter() {
  return (
    <footer className='mt-auto border-t border-line py-6 bg-surface/60'>
      <Container>
        <span className='font-display text-lg font-semibold text-ink'>{FOOTER_TEXT}</span>
      </Container>
    </footer>
  )
}

export default MerchantFooter
