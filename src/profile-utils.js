export function validateProfile(profile) {
  if (!profile || typeof profile !== 'object') return false;
  const { nama, usia, lokasi, hobi, bio } = profile;
  return typeof nama === 'string' && nama.trim().length >= 3 && nama.trim().length <= 50
    && Number.isInteger(Number(usia)) && Number(usia) >= 18 && Number(usia) <= 100
    && typeof lokasi === 'string' && lokasi.trim().length >= 2
    && typeof hobi === 'string' && hobi.trim().length >= 2
    && typeof bio === 'string' && bio.trim().length >= 10 && bio.trim().length <= 300;
}

export function filterProfiles(profiles, query = '') {
  const normalized = String(query).trim().toLocaleLowerCase('id');
  if (!Array.isArray(profiles)) return [];
  if (!normalized) return profiles;
  return profiles.filter(({ nama = '', lokasi = '', hobi = '', bio = '' }) =>
    `${nama} ${lokasi} ${hobi} ${bio}`.toLocaleLowerCase('id').includes(normalized));
}

export function paginateProfiles(profiles, page = 1, pageSize = 6) {
  if (!Array.isArray(profiles)) return [];
  const size = Math.max(1, Math.floor(Number(pageSize) || 1));
  const totalPages = Math.max(1, Math.ceil(profiles.length / size));
  const currentPage = Math.min(totalPages, Math.max(1, Math.floor(Number(page) || 1)));
  return profiles.slice((currentPage - 1) * size, currentPage * size);
}
