import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(40,116,240,0.16),transparent_22%),radial-gradient(circle_at_top_right,rgba(31,194,163,0.18),transparent_18%),linear-gradient(180deg,#ffffff_0%,#f5f7fb_60%,#edf2f7_100%)] text-slate-900 dark:bg-[radial-gradient(circle_at_top_left,rgba(40,116,240,0.18),transparent_18%),radial-gradient(circle_at_top_right,rgba(31,194,163,0.12),transparent_18%),linear-gradient(180deg,#07111f_0%,#0d1628_100%)] dark:text-white">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-4 py-6 lg:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
