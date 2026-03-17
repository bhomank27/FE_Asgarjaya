
import { Member, NewsPost, Statistics } from '../types';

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
    { id: '1', name: 'H. Ahmad Syarif', position: 'Ketua Umum', level: 1, photo: 'https://picsum.photos/seed/member1/200', status: 'active' },
    { id: '2', name: 'Drs. Bambang Sudarso', position: 'Wakil Ketua', level: 2, photo: 'https://picsum.photos/seed/member2/200', status: 'active' },
    { id: '3', name: 'Siti Nurhaliza, S.Pd', position: 'Sekretaris', level: 2, photo: 'https://picsum.photos/seed/member3/200', status: 'active' },
    { id: '4', name: 'Rizki Pratama, SE', position: 'Bendahara', level: 2, photo: 'https://picsum.photos/seed/member4/200', status: 'active' },
];

export const MOCK_NEWS: NewsPost[] = [
    { id: '1', title: 'Silaturahmi Akbar 2024', content: 'Acara silaturahmi...', date: '2024-10-15', type: 'news' },
    { id: '2', title: 'Undangan Rapat Koordinasi', content: 'Mengundang seluruh...', date: '2024-10-20', type: 'invitation' },
];

export const MOCK_STATISTICS: Statistics = {
    active: 1200,
    inactive: 50,
    management: 15,
    regular: 1235
};
