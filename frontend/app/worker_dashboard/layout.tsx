
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  BriefcaseIcon, 
  ClipboardDocumentCheckIcon, 
  UserCircleIcon, 
  ArrowLeftOnRectangleIcon,
  HomeIcon
} from '@heroicons/react/24/outline'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [userName, setUserName] = useState('Worker')

  useEffect(() => {
    // from localStorage - User name load
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUserName(parsedUser.fullName || 'Worker')
    }
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    router.push('/signin')
  }

  const navigation = [
    { name: 'Overview', href: '/worker_dashboard', icon: HomeIcon },
    { name: 'Browse Tasks', href: '/worker_dashboard/tasks', icon: BriefcaseIcon },
    { name: 'My Applications', href: '/worker_dashboard/applications', icon: ClipboardDocumentCheckIcon },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col justify-between hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
            <span>SkillSeed</span>
            <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">Worker</span>
          </div>
          
          <nav className="mt-8 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>

        {}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <UserCircleIcon className="h-9 w-9 text-gray-400" />
            <div>
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[140px]">{userName}</p>
              <p className="text-xs text-gray-500">Worker Account</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
          >
            <ArrowLeftOnRectangleIcon className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {}
      <div className="flex-1 flex flex-col overflow-x-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-8">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Workspace</h1>
          <div className="text-sm text-gray-500 dark:text-gray-400">Welcome back, {userName}!</div>
        </header>

        {}
        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}