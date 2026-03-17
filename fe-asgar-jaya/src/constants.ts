
import { Member, NewsPost, Statistics } from './types';

export const COLORS = {
  PRIMARY: '#037561',
  ACCENT: '#A7DDCE',
  CARBON: '#3C3C3D',
  LIGHT: '#C6C8CA',
  WHITE: '#FFFFFF',
};

// Data Dummy Login untuk Demo
export const DUMMY_CREDENTIALS = {
  SUPER_ADMIN: {
    username: 'superadmin',
    password: 'asgar123',
    email: 'admin-asgar@mail.com'
  },
  ADMIN: {
    username: 'admin',
    password: 'asgar123',
    email: 'asgar-staff@mail.com'
  }
};

export const MOCK_ORG_STRUCTURE: Member[] = [
  { id: '1', name: 'H. Ahmad Syarif', position: 'Ketua Umum', level: 0, photo: 'https://picsum.photos/seed/chairman/200', status: 'active' },
  { id: '2', name: 'Drs. Bambang Sudarso', position: 'Sekretaris Jenderal', level: 1, photo: 'https://picsum.photos/seed/sec/200', status: 'active' },
  { id: '3', name: 'Ibu Hj. Siti Aminah', position: 'Bendahara Umum', level: 1, photo: 'https://picsum.photos/seed/treas/200', status: 'active' },
  { id: '4', name: 'Andi Wijaya', position: 'Divisi Humas', level: 2, photo: 'https://picsum.photos/seed/humas/200', status: 'active' },
  { id: '5', name: 'Siska Pratama', position: 'Divisi Keanggotaan', level: 2, photo: 'https://picsum.photos/seed/member/200', status: 'active' },
];

export const MOCK_NEWS: NewsPost[] = [
  { id: '1', title: 'Silaturahmi Akbar Garut 2024', content: 'Mengundang seluruh anggota untuk hadir dalam acara silaturahmi tahunan.', date: '2024-10-15', type: 'invitation' },
  { id: '2', title: 'Update Forum: Pembangunan Desa', content: 'Diskusi mengenai kontribusi organisasi terhadap pembangunan ekonomi Garut.', date: '2024-10-12', type: 'forum' },
  { id: '3', title: 'Peresmian Kantor Cabang Baru', content: 'Asgar Jaya kini hadir lebih dekat di wilayah Garut Selatan.', date: '2024-10-10', type: 'news' },
];

export const MOCK_STATS: Statistics = {
  active: 450,
  inactive: 50,
  management: 25,
  regular: 475
};
