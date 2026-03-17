export enum UserRole {
  VISITOR = 'VISITOR',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export interface Member {
  id: string;
  name: string;
  position: string;
  level: number;
  photo: string;
  status: 'active' | 'inactive';
}

export interface NewsPost {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'news' | 'invitation' | 'forum';
}

export interface Statistics {
  active: number;
  inactive: number;
  management: number;
  regular: number;
}

// Admin Dashboard specific types
export interface MemberData {
  id: string;
  name: string;
  job: string;
  birthPlace: string;
  birthDate: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image?: string;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  location: string;
  image?: string;
}

export interface SocialMedia {
  instagram: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

export interface AdminAccount {
  id: string;
  username: string;
  email: string;
  role: string;
  dateJoined: string;
}
