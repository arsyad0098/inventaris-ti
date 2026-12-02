import { NavLink } from 'react-router-dom';
import {
  Activity,
  LayoutDashboard,
  Laptop,
  PackageCheck,
  MessageSquareWarning,
  Wrench,
  FileCheck2,
  UserMinus,
  Truck,
  AlertTriangle,
  Database,
  Users,
  BrainCircuit,
  History,
  Settings,
  Building2,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ROLE_LABELS, type UserRole } from '../../lib/constants';

interface MenuItem {
  label: string;
  to: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const WORKSPACE_MENUS: MenuItem[] = [
  {
    label: 'Overview',
    to: '/',
    icon: LayoutDashboard,
    roles: ['karyawan', 'perwakilan_unit', 'staf_it', 'admin', 'hr'],
  },
  {
    label: 'Inventaris Aset',
    to: '/inventaris',
    icon: Laptop,
    roles: ['karyawan', 'perwakilan_unit', 'staf_it', 'admin'],
  },
  {
    label: 'Penerimaan & Klaim',
    to: '/penerimaan',
    icon: PackageCheck,
    roles: ['perwakilan_unit', 'staf_it', 'admin'],
  },
  {
    label: 'Pengajuan & AI',
    to: '/pengajuan',
    icon: MessageSquareWarning,
    roles: ['karyawan', 'perwakilan_unit', 'staf_it', 'admin'],
  },
  {
    label: 'Perbaikan',
    to: '/perbaikan',
    icon: Wrench,
    roles: ['perwakilan_unit', 'staf_it', 'admin'],
  },
  {
    label: 'Serah Terima',
    to: '/serah-terima',
    icon: FileCheck2,
    roles: ['karyawan', 'perwakilan_unit', 'staf_it', 'admin'],
  },
  {
    label: 'Offboarding Resign',
    to: '/offboarding',
    icon: UserMinus,
    roles: ['hr', 'staf_it', 'admin'],
  },
  {
    label: 'Pengiriman Antar Lokasi',
    to: '/pengiriman',
    icon: Truck,
    roles: ['staf_it', 'admin'],
  },
  {
    label: 'Peringatan',
    to: '/peringatan',
    icon: AlertTriangle,
    roles: ['staf_it', 'admin'],
  },
];

const ADMIN_MENUS: MenuItem[] = [
  { label: 'Data Induk', to: '/admin/data-induk', icon: Database, roles: ['admin'] },
  { label: 'Pengguna & Peran', to: '/admin/pengguna', icon: Users, roles: ['admin'] },
  { label: 'Evaluasi Saran AI', to: '/admin/evaluasi-ai', icon: BrainCircuit, roles: ['admin'] },
  { label: 'Audit Log', to: '/admin/audit-log', icon: History, roles: ['admin'] },
  { label: 'Pengaturan', to: '/admin/pengaturan', icon: Settings, roles: ['admin'] },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const { user, profile, signOut } = useAuth();
  const role: UserRole = profile?.role ?? 'karyawan';

  const visibleWorkspace = WORKSPACE_MENUS.filter((m) => m.roles.includes(role));
  const visibleAdmin = ADMIN_MENUS.filter((m) => m.roles.includes(role));

  const namaPengguna = profile?.employee?.nama || user?.email || 'Pengguna';
  const inisial = namaPengguna
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const renderLink = (item: MenuItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === '/'}
        onClick={onClose}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isActive
              ? 'bg-indigo-500/15 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
          }`
        }
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="truncate">{item.label}</span>
      </NavLink>
    );
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-slate-50/95 transition-transform duration-200 dark:border-slate-800/80 dark:bg-[#0D111C] lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header (Sesuai Prototype) */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <Activity className="h-4 w-4" />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              AssetTrack TI
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
              v1.2
            </span>
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          <div>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Workspace
            </p>
            <nav className="space-y-1">{visibleWorkspace.map(renderLink)}</nav>
          </div>

          {visibleAdmin.length > 0 && (
            <div>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Administration
              </p>
              <nav className="space-y-1">{visibleAdmin.map(renderLink)}</nav>
            </div>
          )}
        </div>

        {/* Footer Unit & Profil Pengguna */}
        <div className="border-t border-slate-200 p-3 dark:border-slate-800/80">
          <div className="mb-2 flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
            <Building2 className="h-4 w-4 shrink-0 text-indigo-500" />
            <span className="truncate font-medium">
              {profile?.unit?.nama || 'Wilmar Consultancy Services'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800/60">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                {inisial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {namaPengguna}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {ROLE_LABELS[role]}
                </p>
              </div>
            </div>
            <button
              onClick={signOut}
              title="Keluar"
              className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}