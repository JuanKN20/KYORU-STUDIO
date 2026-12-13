import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Juegos from './pages/Juegos';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Trabajos from './pages/Trabajos';
import Yorutsugi from './pages/Yorutsugi';
import Estudio from './pages/Estudio';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import AdminLayout from './admin/AdminLayout';
import AdminGuard from './admin/AdminGuard';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import AdminProjects from './admin/projects/AdminProjects';
import AdminServices from './admin/services/AdminServices';
import AdminProducts from './admin/products/AdminProducts';
import AdminContacts from './admin/contacts/AdminContacts';
import AdminRootRedirect from './admin/AdminRootRedirect';
import RouteMetadata from './components/RouteMetadata';
import { i18nPilot } from './hooks/useLocale';
import { corePublicPaths, localizedPath } from './data/locales';
import { disciplines, servicePath } from './data/disciplines';

const publicPages = {
  '/': Home,
  '/services': Services,
  '/contact': Contact,
  '/trabajos': Trabajos,
  '/trabajos/yorutsugi': Yorutsugi,
  '/estudio': Estudio,
  '/juegos': Juegos,
} satisfies Record<(typeof corePublicPaths)[number], typeof Home>;

function AppContent() {
  const showInternalRoutes = import.meta.env.VITE_SHOW_INTERNAL_ROUTES === 'true';
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const legacyHome = { pathname: '/', search: location.search, hash: location.hash };

  return (
    <div className="akai-shell flex min-h-screen flex-col">
      <RouteMetadata pathname={location.pathname} />
      {!isAdminPath ? <Navbar /> : null}
      <main className="w-full flex-1">
        <Routes>
          {corePublicPaths.flatMap((path) => {
            const Page = publicPages[path];
            return i18nPilot
              ? (['en', 'es'] as const).map((locale) => {
                  const url = localizedPath(path, locale);
                  return <Route key={url} path={url} element={<Page />} />;
                })
              : [<Route key={path} path={path} element={<Page />} />];
          })}
          {i18nPilot
            ? disciplines.flatMap(({ slug }) => (['en', 'es'] as const).map((locale) => {
                const url = localizedPath(servicePath(slug), locale);
                return <Route key={url} path={url} element={<ServiceDetail explicitSlug={slug} />} />;
              }))
            : <Route path="/services/:slug" element={<ServiceDetail />} />}

          <Route path="/home" element={<Navigate to={legacyHome} replace />} />

          <Route path="/usuarios" element={<Navigate to={legacyHome} replace />} />
          <Route path="/login" element={<Navigate to={legacyHome} replace />} />
          <Route path="/noticias" element={<Navigate to={legacyHome} replace />} />

          {showInternalRoutes ? (
            <>
              <Route path="/admin/login" element={<AdminLogin showInternalRoutes={showInternalRoutes} />} />
              <Route
                path="/admin"
                element={
                  <AdminGuard showInternalRoutes={showInternalRoutes}>
                    <AdminLayout />
                  </AdminGuard>
                }
              >
                <Route index element={<AdminRootRedirect />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="contacts" element={<AdminContacts />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
              </Route>
            </>
          ) : (
            <Route path="/admin/*" element={<Navigate to="/" replace />} />
          )}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdminPath ? <Footer /> : null}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;
