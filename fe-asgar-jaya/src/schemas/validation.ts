import { z } from 'zod';

export const loginSchema = z.object({
    username: z.string()
        .min(3, 'Username minimal 3 karakter')
        .max(50, 'Username maksimal 50 karakter'),
    password: z.string()
        .min(6, 'Password minimal 6 karakter')
});

export const memberSchema = z.object({
    name: z.string().min(3, 'Nama minimal 3 karakter'),
    job: z.string().min(2, 'Pekerjaan minimal 2 karakter'),
    birthPlace: z.string().min(2, 'Tempat lahir minimal 2 karakter'),
    birthDate: z.string().min(1, 'Tanggal lahir wajib diisi'),
});

export const newsSchema = z.object({
    title: z.string().min(5, 'Judul minimal 5 karakter'),
    category: z.string().min(1, 'Kategori wajib dipilih'),
    date: z.string().min(1, 'Tanggal wajib diisi'),
});

export const eventSchema = z.object({
    name: z.string().min(5, 'Nama event minimal 5 karakter'),
    date: z.string().min(1, 'Tanggal wajib diisi'),
    location: z.string().min(3, 'Lokasi minimal 3 karakter'),
});

export const adminSchema = z.object({
    username: z.string().min(3, 'Username minimal 3 karakter'),
    email: z.string().email('Email tidak valid'),
    password: z.string().min(6, 'Password minimal 6 karakter'),
    role: z.enum(['ADMIN', 'SUPER_ADMIN']),
});
