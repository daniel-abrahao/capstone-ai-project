import type { ReactNode } from 'react'
import { Layout } from './Layout'

export type ModalLayoutProps = {
  children: ReactNode
  maxWidthClass?: string
}

export function ModalLayout({ children, maxWidthClass = 'max-w-[540px]' }: ModalLayoutProps) {
  return (
    <Layout>
      <div className="relative min-h-[calc(100vh-48px)] bg-[#0b192e] overflow-hidden flex items-center justify-center p-4 sm:p-8">
        {/* Decorative navy illustrated background with subtle books & geometric shapes */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <circle cx="140" cy="140" r="110" fill="#13294b" />
          <circle cx="1060" cy="640" r="150" fill="#13294b" />
          <rect x="60" y="520" width="90" height="130" transform="rotate(-12 60 520)" fill="#1d3b6b" />
          <rect x="85" y="540" width="90" height="130" transform="rotate(6 85 540)" fill="#0f62fe" fillOpacity="0.35" />
          <rect x="980" y="90" width="110" height="150" transform="rotate(14 980 90)" fill="#1d3b6b" />
          <rect x="1020" y="120" width="80" height="120" transform="rotate(-8 1020 120)" fill="#78a9ff" fillOpacity="0.25" />
          <path d="M220 720 L310 660 L370 760 Z" fill="#1d3b6b" />
          <path d="M880 340 L940 310 L960 390 Z" fill="#0f62fe" fillOpacity="0.25" />
        </svg>

        <div
          className={`relative z-10 w-full ${maxWidthClass} bg-surface border border-border p-6 sm:p-8`}
        >
          {children}
        </div>
      </div>
    </Layout>
  )
}
