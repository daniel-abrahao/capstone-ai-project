import type { ReactNode } from 'react'
import { AppHeader } from './AppHeader'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-text flex flex-col">
      <AppHeader />
      <main className="flex-1">{children}</main>
    </div>
  )
}
