import { Logo } from "./logo"
import { NavLinks } from "./nav-links"
import { PhoneMenu } from "./phone-menu"

function SiteHeader() {
  return (
    <header className="wrap relative flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5">
      <Logo />
      <NavLinks />
      <PhoneMenu />
    </header>
  )
}

export { SiteHeader }
