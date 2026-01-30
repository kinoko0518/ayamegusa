import { useState, useEffect } from 'react'
import Header from './components/Header'
import TopPage from './pages/TopPage'
import TryNow from './pages/TryNow'

function App() {
    const [currentPage, setCurrentPage] = useState(window.location.hash || '#/')

    useEffect(() => {
        const handleHashChange = () => {
            setCurrentPage(window.location.hash || '#/')
        }
        window.addEventListener('hashchange', handleHashChange)
        return () => window.removeEventListener('hashchange', handleHashChange)
    }, [])

    const renderPage = () => {
        switch (currentPage) {
            case '#/try':
                return <TryNow />
            default:
                return <TopPage />
        }
    }

    return (
        <>
            <Header />
            {renderPage()}
        </>
    )
}

export default App
