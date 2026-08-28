import { MainNav } from "@/components/main-nav"
import { UserNav } from "@/components/user-nav"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-apple-separator-light bg-white/80 backdrop-blur-md dark:border-apple-separator-dark dark:bg-apple-dark-gray6/80">
      <div className="flex h-11 items-center px-4">
        <MainNav />
        <div className="ml-auto flex items-center space-x-4">
          <UserNav />
        </div>
      </div>
    </header>
  )
}
