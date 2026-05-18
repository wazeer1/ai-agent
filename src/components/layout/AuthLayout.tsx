import { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { systemConfig } from '@/config/systemConfig'

interface AuthLayoutProps {
  children?: ReactNode
  className?: string
  brand?: {
    name: string
    logo?: ReactNode
    href?: string
  }
}

export function AuthLayout({
  children,
  className,
  brand = { name: systemConfig.name, href: '/' },
}: AuthLayoutProps) {
  return (
    <div className={cn('min-h-screen flex flex-col bg-background', className)}>
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <Link
          to={brand.href || '/'}
          className="inline-flex items-center gap-2 text-xl font-bold text-foreground hover:opacity-80 transition-opacity"
        >
          {brand.logo || <Zap className="h-8 w-8 text-primary" />}
          <span>{brand.name}</span>
        </Link>
        {/* Add additional header content if needed */}
      </header>

      <main className="flex flex-grow justify-center items-center p-6">
        <div className="w-full max-w-md">{children || <Outlet />}</div>
      </main>

      <footer className="px-6 py-4 border-t border-border text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
      </footer>
    </div>
  )
}
