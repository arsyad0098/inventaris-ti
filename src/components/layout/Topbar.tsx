import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, Moon, Search, Sun, ChevronRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { ROLE_LABELS } from '../../lib/constants';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Portfolio Analytics',
  '/inventaris': 'Daftar Inventaris Aset',
  '/penerimaan': 'Penerimaan & Klaim Kepemilikan',
  '/pengajuan': 'Pengajuan Keluhan & Saran AI',
  '/perbaikan': 'Manajemen Perbaikan',
  '/serah-terima': 'Serah Terima Perangkat',
  '/offboarding': 'Offboarding Karyawan Resign',
  '/pengiriman': 'Pengiriman Antar Lokasi',
  '/peringatan': 'Peringatan Sistem',
  '/notifikasi': 'Notifikasi',
  '/admin/data-induk': 'Data Induk',
  '/admin/pengguna': 'Pengguna & Peran',
  '/admin/evaluasi-ai': 'Evaluasi Akurasi AI',
  '/admin/audit-log': 'Audit Log Perubahan',
  '/admin/pengaturan': 'Pengaturan Ambang Batas',
};

export function Topbar({ onOpenMobile }: { onOpenMobile: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const { profile, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const pageTitle = ROUTE_TITLES[location.pathname] || 'Detail Halaman';
  const sectionName = location.pathname.startsWith('/admin') ? 'Administration' : 'Workspace';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/inventaris?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const nama = profile?.employee?.nama || user?.email || 'User';
  const inisial = nama.slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-slate-800/80 dark:bg-[#0B0F19]/90 lg:px-6">
      {/* Kiri: Tombol Menu Mobile & Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden items-center gap-2 text-sm sm:flex">
          <span className="font-semibold text-slate-900 dark:text-white">{sectionName}</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="text-slate-500 dark:text-slate-400">{pageTitle}</span>
        </div>
      </div>

      {/* Tengah: Global Search (Kode Aset, Nomor Seri, Pemegang) */}
      <form onSubmit={handleSearch} className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari kode aset, nomor seri, pemegang..."
          className="w-full rounded-lg border border-slate-200 bg-slate-100/70 py-1.5 pl-9 pr-12 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:focus:border-indigo-500"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-300 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 dark:border-slate-700 sm:inline-block">
          Enter
        </kbd>
      </form>

      {/* Kanan: Notifikasi, Theme Toggle (Dark/Light), & Badge Peran */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/notifikasi')}
          title="Notifikasi"
          className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-500" />
        </button>

        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Ganti ke Tema Terang' : 'Ganti ke Tema Gelap'}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        <div className="ml-1 hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 dark:border-slate-800 dark:bg-slate-900 md:flex">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
            {inisial}
          </span>
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
            {profile ? ROLE_LABELS[profile.role] : 'Memuat...'}
          </span>
        </div>
      </div>
    </header>
  );
}