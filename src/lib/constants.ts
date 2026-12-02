export type UserRole =
  | 'karyawan'
  | 'perwakilan_unit'
  | 'staf_it'
  | 'admin'
  | 'hr';

export const ROLE_LABELS: Record<UserRole, string> = {
  karyawan: 'Karyawan',
  perwakilan_unit: 'Perwakilan Unit',
  staf_it: 'Staf IT',
  admin: 'Admin Sistem',
  hr: 'HR',
};

export type AssetStatus =
  | 'Aktif'
  | 'Belum teridentifikasi'
  | 'Di ruang IT'
  | 'Dalam perbaikan'
  | 'Siap diserahkan'
  | 'Menunggu pengembalian'
  | 'Menunggu pengiriman'
  | 'Dalam pengiriman'
  | 'Cadangan'
  | 'Dihapusbukukan';

// Aturan transisi status yang diizinkan (Tabel 5 / BR-11)
export const ALLOWED_STATUS_TRANSITIONS: Record<AssetStatus, AssetStatus[]> = {
  'Aktif': ['Di ruang IT', 'Menunggu pengembalian', 'Dihapusbukukan'],
  'Belum teridentifikasi': ['Di ruang IT'],
  'Di ruang IT': ['Dalam perbaikan', 'Cadangan', 'Menunggu pengiriman'],
  'Dalam perbaikan': ['Siap diserahkan', 'Dihapusbukukan'],
  'Siap diserahkan': ['Aktif'],
  'Menunggu pengembalian': ['Di ruang IT'],
  'Menunggu pengiriman': ['Dalam pengiriman'],
  'Dalam pengiriman': ['Aktif', 'Cadangan'],
  'Cadangan': ['Aktif', 'Menunggu pengiriman', 'Dihapusbukukan'],
  'Dihapusbukukan': [],
};

// Label tetap untuk fitur AI Klasifikasi Keluhan (Tabel 18)
export const AI_DEVICE_CATEGORIES = [
  'Laptop',
  'PC desktop',
  'Monitor',
  'Printer',
  'Perangkat jaringan',
  'UPS',
  'Aksesoris',
  'Lainnya',
] as const;

export const AI_ISSUE_TYPES = [
  'Tidak menyala',
  'Layar bermasalah',
  'Kinerja lambat',
  'Perlu instal ulang atau perangkat lunak',
  'Kerusakan fisik',
  'Masalah koneksi',
  'Masalah cetak',
  'Lainnya',
] as const;

export const AI_PRIORITIES = ['Tinggi', 'Sedang', 'Rendah'] as const;