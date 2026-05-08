import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import QuoteBanner from './QuoteBanner'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Nav />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <QuoteBanner />
      <Footer />
    </div>
  )
}
