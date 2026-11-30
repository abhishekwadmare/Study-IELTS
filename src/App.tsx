import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import { AuthProvider, useAuth } from './lib/auth'
import { ProgressProvider } from './lib/progress'
import { supabaseConfigured } from './lib/supabase'
import { FullPageSpinner } from './components/ui'
import { AppLayout } from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'

// Pages that aren't needed on first load are downloaded on demand.
const Landing = lazy(() => import('./pages/Landing'))
const Login = lazy(() => import('./pages/Auth').then((m) => ({ default: m.Login })))
const Signup = lazy(() => import('./pages/Auth').then((m) => ({ default: m.Signup })))
const Forgot = lazy(() => import('./pages/Auth').then((m) => ({ default: m.Forgot })))
const ResetPassword = lazy(() => import('./pages/Auth').then((m) => ({ default: m.ResetPassword })))
const Pending = lazy(() => import('./pages/Auth').then((m) => ({ default: m.Pending })))
const Catalogue = lazy(() => import('./pages/Courses').then((m) => ({ default: m.Catalogue })))
const CoursePage = lazy(() => import('./pages/Courses').then((m) => ({ default: m.CoursePage })))
const LessonPage = lazy(() => import('./pages/Lesson'))
const Admin = lazy(() => import('./pages/Admin'))
const ProfilePage = lazy(() => import('./pages/Profile'))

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
        <p className="mt-2 text-ink-soft/80">
          Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env.local</code> (see <code>.env.example</code>).
        </p>
      </div>
    </div>
  )
}

export default function App() {
  if (!supabaseConfigured) return <SetupNeeded />
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <ProgressProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Suspense fallback={<FullPageSpinner />}>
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
                {import.meta.env.DEV && <Route path="/dev/home" element={<Dashboard />} />}
                {import.meta.env.DEV && <Route path="/dev/courses/:courseId" element={<CoursePage />} />}
                {import.meta.env.DEV && <Route path="/dev/profile" element={<ProfilePage />} />}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ProgressProvider>
      </AuthProvider>
    </MotionConfig>
  )
}
