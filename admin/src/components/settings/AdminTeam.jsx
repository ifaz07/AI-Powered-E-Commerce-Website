import { useAdminTeam } from '../../hooks/useAdminTeam.js'
import { labelClass } from '../../config/ui.js'
import Avatar from '../Avatar.jsx'
import EmptyState from '../EmptyState.jsx'

function AdminTeam({ heading, empty }) {
  const team = useAdminTeam()

  return (
    <div className='flex flex-col gap-3'>
      <h3 className={labelClass}>{heading}</h3>
      {team.length === 0 ? (
        <EmptyState {...empty} />
      ) : (
        <ul className='flex flex-col gap-3'>
          {team.map(({ id, name, title, email, access }) => (
            <li key={id} className='flex items-center justify-between gap-4 p-4 rounded-md bg-inset'>
              <div className='flex items-center gap-3 min-w-0'>
                <Avatar name={name} />
                <div className='min-w-0'>
                  <div className='text-sm font-medium text-ink'>{name}</div>
                  <div className='text-xs text-outline truncate'>
                    {title} • {email}
                  </div>
                </div>
              </div>
              <span className='shrink-0 px-2 py-1 rounded-sm bg-surface text-xs font-mono text-muted'>{access}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default AdminTeam
