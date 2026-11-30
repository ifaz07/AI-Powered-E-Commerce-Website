import avatar from '../../assets/concierge/concierge-avatar.webp'

function ConciergeAvatar({ className = '' }) {
  return <img src={avatar} alt='' width={384} height={384} className={`rounded-full object-cover select-none ${className}`} />
}

export default ConciergeAvatar
