import { Outlet } from 'react-router-dom'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'

function AppLayout() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

export default AppLayout
