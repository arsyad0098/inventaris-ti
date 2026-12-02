import type { AssetStatus, UserRole } from '../lib/constants';

export interface Unit {
  id: string;
  kode: string;
  nama: string;
  aktif: boolean;
}

export interface Location {
  id: string;
  nama: string;
  tipe: 'kantor' | 'ruang IT' | 'kantor pusat' | 'vendor';
  alamat: string | null;
}

export interface Employee {
  id: string;
  unit_id: string;
  nama: string;
  email: string;
  status: 'aktif' | 'resign';
  tanggal_resign: string | null;
}

export interface Profile {
  id: string;
  employee_id: string | null;
  unit_id: string | null;
  role: UserRole;
  employee?: Employee;
  unit?: Unit;
}

export interface AssetCategory {
  id: string;
  nama: string;
  prefix_kode: string;
}

export interface Asset {
  id: string;
  kode_aset: string;
  kode_aset_resmi: string | null;
  kategori_id: string;
  unit_pemilik_id: string | null;
  pemegang_id: string | null;
  lokasi_id: string | null;
  nomor_seri: string;
  merek: string;
  model: string;
  spesifikasi: string | null;
  tanggal_beli: string | null;
  garansi_hingga: string | null;
  status: AssetStatus;
  kondisi: 'Baik' | 'Rusak Ringan' | 'Rusak Berat';
  foto_url: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface RepairRequest {
  id: string;
  nomor_tiket_jira: string | null;
  asset_id: string | null;
  pengaju_id: string;
  keluhan: string;
  kategori_final: string | null;
  prioritas_final: 'Tinggi' | 'Sedang' | 'Rendah' | null;
  status: 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';
  waktu_diajukan: string;
}

export interface AISuggestion {
  id: string;
  sumber: 'pengajuan' | 'penerimaan';
  sumber_id: string;
  teks_keluhan: string;
  kategori_perangkat: string;
  jenis_masalah: string;
  prioritas: 'Tinggi' | 'Sedang' | 'Rendah';
  keyakinan: number;
  model: string;
  status: 'menunggu' | 'diterima' | 'diubah';
  ditinjau_oleh: string | null;
  waktu: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  judul: string;
  isi: string;
  tautan: string | null;
  dibaca: boolean;
  waktu: string;
}