import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111625]">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Halaman ini siap dibangun pada fase berikutnya.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Toaster position="top-right" richColors />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<DashboardPage />} />
              <Route path="/inventaris" element={<PlaceholderPage title="Inventaris Aset TI" />} />
              <Route path="/penerimaan" element={<PlaceholderPage title="Penerimaan & Klaim Kepemilikan" />} />
              <Route path="/pengajuan" element={<PlaceholderPage title="Pengajuan Keluhan & Saran AI" />} />
              <Route path="/perbaikan" element={<PlaceholderPage title="Manajemen Perbaikan" />} />
              <Route path="/serah-terima" element={<PlaceholderPage title="Serah Terima Perangkat" />} />
              <Route path="/offboarding" element={<PlaceholderPage title="Offboarding Karyawan Resign" />} />
              <Route path="/pengiriman" element={<PlaceholderPage title="Pengiriman Antar Lokasi" />} />
              <Route path="/peringatan" element={<PlaceholderPage title="Peringatan Sistem" />} />
              <Route path="/notifikasi" element={<PlaceholderPage title="Pusat Notifikasi" />} />

              <Route
                path="/admin/data-induk"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PlaceholderPage title="Data Induk (Unit, Lokasi, Kategori, Karyawan)" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pengguna"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PlaceholderPage title="Manajemen Pengguna & Peran" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/evaluasi-ai"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PlaceholderPage title="Evaluasi Akurasi Klasifikasi AI" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/audit-log"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PlaceholderPage title="Audit Log Perubahan" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pengaturan"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <PlaceholderPage title="Pengaturan Ambang Batas Sistem" />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}