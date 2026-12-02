import { Plus, FileBarChart, AlertTriangle, Laptop, CheckCircle2, Wrench } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ROLE_LABELS } from '../../lib/constants';

export function DashboardPage() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();

  const kpiCards = [
    { label: 'TOTAL ASET TERDAFTAR', value: '0', sub: 'Menunggu input data aset', icon: Laptop, color: 'text-indigo-500' },
    { label: 'ASET AKTIF DIGUNAKAN', value: '0', sub: 'Terpasang pada pemegang', icon: CheckCircle2, color: 'text-emerald-500' },
    { label: 'DI RUANG IT & PERBAIKAN', value: '0', sub: 'Sedang ditangani staf IT', icon: Wrench, color: 'text-amber-500' },
    { label: 'PERINGATAN AKTIF', value: '0', sub: 'Tak dikenal >7h / Mengendap >14h', icon: AlertTriangle, color: 'text-rose-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800/80 dark:bg-[#111625] lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>SISTEM TERHUBUNG KE SUPABASE</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Portfolio Inventaris & Siklus Hidup TI
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Selamat datang, <strong className="text-slate-700 dark:text-slate-200">{profile?.employee?.nama || user?.email}</strong> ({profile ? ROLE_LABELS[profile.role] : '-'}).
          </p>
        </div>

        {(profile?.role === 'staf_it' || profile?.role === 'admin') && (
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/inventaris')}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Tambah Aset</span>
            </button>
            <button
              onClick={() => navigate('/penerimaan')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <FileBarChart className="h-4 w-4" />
              <span>Catat Penerimaan</span>
            </button>
          </div>
        )}
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Key Performance Indicators
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800/80 dark:bg-[#111625]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </span>
                  <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800/80">
                    <Icon className={`h-4 w-4 ${card.color}`} />
                  </div>
                </div>
                <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                  {card.value}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}