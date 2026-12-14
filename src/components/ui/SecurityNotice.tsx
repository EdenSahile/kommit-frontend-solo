import { LockIcon } from 'lucide-react'

import { securityNoticeText } from '@/data/auth'

function SecurityNotice() {
  return (
    <div className="flex items-center gap-2 pt-8">
      <LockIcon className="size-3 text-ink-soft/60" />
      <span className="text-[10px] leading-[15px] font-medium tracking-[1px] text-ink-soft/60 uppercase">
        {securityNoticeText}
      </span>
    </div>
  )
}

export default SecurityNotice
