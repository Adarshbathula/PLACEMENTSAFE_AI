import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import MobileNav from './MobileNav'

export default function AppShell() {
  return (
    <div className="min-h-screen xl:flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="px-4 py-6 xl:px-8">
          <MobileNav />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
