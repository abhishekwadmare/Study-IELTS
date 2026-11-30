import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AuthProvider, useAuth } from './lib/auth'
import { ProgressProvider } from './lib/progress'
import { supabaseConfigured } from './lib/supabase'
import { FullPageSpinner } from './components/ui'
import { AppLayout } from './layouts/AppLayout'
import Landing from './pages/Landing'
import { Forgot, Login, Pending, ResetPassword, Signup } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import { Catalogue, CoursePage } from './pages/Courses'
import LessonPage from './pages/Lesson'
import Admin from './pages/Admin'
import ProfilePage from './pages/Profile'

function RequireApproved({ children }: { children: ReactNode }) {
  const { loading, session, profile } = useAuth()
  if (loading) return <FullPageSpinner />
  if (!session) return <Navigate to="/login" replace />
  if (!profile) return <FullPageSpinner />
  if (profile.status !== 'approved') return <Navigate to="/pending" replace />
  return <>{children}</>
}

function RequireAdmin({ children }: { children: ReactNode }) {
  const { profile } = useAuth()
  return profile?.is_admin ? <>{children}</> : <Navigate to="/home" replace />
}

function Home() {
  const { loading, session } = useAuth()
  if (loading) return <FullPageSpinner />
  return session ? <Navigate to="/home" replace /> : <Landing />
}

function SetupNeeded() {
  return (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="text-2xl font-extrabold">Supabase is not configured</h1>
        <p className="mt-2 text-navy-700/70">
          Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code> (see <code>.env.example</code>).
        </p>
      </div>
    </div>
  )
}

export default function App() {
  if (!supabaseConfigured) return <SetupNeeded />
  return (
    <AuthProvider>
      <ProgressProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot" element={<Forgot />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/pending" element={<Pending />} />
            <Route
              element={
                <RequireApproved>
                  <AppLayout />
                </RequireApproved>
              }
            >
              <Route path="/home" element={<Dashboard />} />
              <Route path="/courses" element={<Catalogue />} />
              <Route path="/courses/:courseId" element={<CoursePage />} />
              <Route path="/learn/:courseId/:lessonId" element={<LessonPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route
                path="/admin"
                element={
                  <RequireAdmin>
                    <Admin />
                  </RequireAdmin>
                }
              />
            </Route>
            {import.meta.env.DEV && <Route path="/dev/learn/:courseId/:lessonId" element={<LessonPage />} />}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </AuthProvider>
  )
}
