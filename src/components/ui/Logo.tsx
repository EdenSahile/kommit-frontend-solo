import logoKommit from '@/assets/F1/logoKommit.png'
import { logoText } from '@/data/home'

function Logo() {
  return (
    <div className="flex items-center gap-[3px]">
      <img
        src={logoKommit}
        alt=""
        className="h-[28.671px] w-[35.128px] object-cover"
      />
      <span className="text-[20px] leading-7 font-bold tracking-[-0.5px] text-logo">
        {logoText}
      </span>
    </div>
  )
}

export default Logo
