import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AllTacticsPage from './pages/AllTacticsPage'
import SectionPage from './pages/SectionPage'
import TacticPage from './pages/TacticPage'
import BattlesIndexPage from './pages/BattlesIndexPage'
import BattlePage from './pages/BattlePage'
import UnitMatchupPage from './pages/UnitMatchupPage'
import NotFoundPage from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'tactics', element: <AllTacticsPage /> },
      { path: 'tactics/:category', element: <SectionPage /> },
      { path: 'tactics/:category/:id', element: <TacticPage /> },
      { path: 'battles', element: <BattlesIndexPage /> },
      { path: 'battle/:id', element: <BattlePage /> },
      { path: 'basic-knowledge', element: <UnitMatchupPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
