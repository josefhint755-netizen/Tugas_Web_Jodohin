import { describe, expect, it } from 'vitest';
import { filterProfiles, paginateProfiles, validateProfile } from './profile-utils';

const valid = { nama: 'Sari', usia: 24, lokasi: 'Jakarta', hobi: 'Membaca', bio: 'Suka membaca buku dan berjalan pagi.' };
const profiles = [
  { ...valid, nama: 'Sari' },
  { ...valid, nama: 'Budi', lokasi: 'Bandung', hobi: 'Bersepeda' },
  { ...valid, nama: 'Dewi', lokasi: 'Surabaya' },
];

describe('validateProfile', () => {
  it('menerima profil valid', () => { expect(validateProfile(valid)).toBe(true); });
  it('menolak usia di bawah batas minimum', () => { expect(validateProfile({ ...valid, usia: 17 })).toBe(false); });
  it('menolak nama kosong atau terlalu pendek', () => { expect(validateProfile({ ...valid, nama: '  ' })).toBe(false); });
});

describe('filterProfiles', () => {
  it('mencari tanpa membedakan kapital dan spasi tepi', () => { expect(filterProfiles(profiles, '  JAKARTA ')[0].nama).toBe('Sari'); });
  it('mengembalikan semua profil saat query kosong', () => { expect(filterProfiles(profiles, ' ')).toHaveLength(3); });
  it('mengembalikan array kosong untuk query yang tidak cocok', () => { expect(filterProfiles(profiles, 'tidak ada')).toEqual([]); });
});

describe('paginateProfiles', () => {
  it('mengambil item pada halaman yang diminta', () => { expect(paginateProfiles(profiles, 2, 2).map(p => p.nama)).toEqual(['Dewi']); });
  it('membatasi halaman di luar rentang ke halaman terakhir', () => { expect(paginateProfiles(profiles, 99, 2)).toHaveLength(1); });
  it('menjaga ukuran halaman minimal satu', () => { expect(paginateProfiles(profiles, 1, 0)).toHaveLength(1); });
});
