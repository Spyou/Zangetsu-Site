import { Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollManager } from './components/ScrollManager'
import { ReleasesProvider } from './hooks/ReleasesProvider'
import { ThemeProvider } from './hooks/ThemeProvider'
import { GuidePage } from './pages/GuidePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ResetPasswordPage } from './pages/ResetPasswordPage'
import { isPasswordRecoveryLink } from './lib/passwordReset'

export default function App() {
  const recoveryLink = isPasswordRecoveryLink(window.location)

  return (
    <ThemeProvider>
      <ReleasesProvider>
        <ScrollManager />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-crimson focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {recoveryLink ? (
              <ResetPasswordPage />
            ) : (
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/guide" element={<GuidePage />} />
                {/* Legacy alias — /install now lives under the full guide. */}
                <Route path="/install" element={<Navigate to="/guide" replace />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            )}
          </main>
          <Footer />
        </div>
      </ReleasesProvider>
    </ThemeProvider>
  )
}
