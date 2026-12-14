import { footerTexts } from '@/data/home'

function SiteFooter() {
  return (
    <footer className="flex w-full flex-col items-center justify-end px-6 py-10 md:px-[156px]">
      <p className="w-full text-center text-sm leading-5 text-ink-soft">
        {footerTexts.prefix}
        <a
          className="font-bold"
          href={footerTexts.linkHref}
          target="_blank"
          rel="noreferrer"
        >
          {footerTexts.linkLabel}
        </a>
        {footerTexts.suffix}
      </p>
    </footer>
  )
}

export default SiteFooter
