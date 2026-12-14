export interface SchoolProfile {
  name: string;
  shortName: string;
  nsm: string;
  npsn: string;
  accreditation: string;
  address: string;
  subdistrict: string;
  district: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  whatsapp: string;
  oldWebsiteUrl: string;
  logoUrl: string;
  headmasterName: string;
  headmasterTitle: string;
  headmasterPhotoUrl: string;
  headmasterSpeech: string;
  vision: string;
  missions: string[];
  goals: string[];
  historyText: string;
  slogans: {
    primary: string[];
    historical: string[];
  };
  organizationStructureUrl?: string;
  googleMapsEmbedUrl?: string;
}

export interface TeacherStaff {
  id: string;
  name: string;
  role: string;
  nip?: string;
  subject?: string;
  education: string;
  photoUrl?: string;
  status: 'active' | 'retired' | 'archive';
  order: number;
}

export interface Facility {
  id: string;
  title: string;
  category: string;
  description: string;
  photoUrl: string;
  iconName: string;
  order: number;
  featured: boolean;
}

export interface Achievement {
  id: string;
  studentName: string;
  studentClass: string;
  competitionName: string;
  category: string;
  level: 'Kabupaten' | 'Karesidenan' | 'Provinsi' | 'Nasional' | 'Internasional';
  year: number;
  award: string;
  photoUrl?: string;
  certificateUrl?: string;
  order: number;
  featured: boolean;
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  category: 'Keagamaan & Salaf' | 'Keterampilan & Vokasi' | 'Teknologi & Digital' | 'Akademik & Sains' | 'Karakter & Olahraga' | 'Ekstrakurikuler';
  status: 'aktif' | 'pengembangan' | 'arsip';
  tagline: string;
  description: string;
  photoUrl?: string;
  curriculumHighlights?: string[];
  order: number;
  featured: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  publishDate: string; // ISO date string or formatted date
  author: string;
  category: 'Kegiatan Sekolah' | 'Dunia Madrasah' | 'Keagamaan' | 'Prestasi' | 'Arsip Berita';
  thumbnailUrl: string;
  status: 'published' | 'draft' | 'archived';
  views: number;
  photos?: string[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  publishDate: string;
  targetAudience: 'Umum' | 'Siswa' | 'Wali Santri' | 'Guru';
  important: boolean;
  status: 'active' | 'archived';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 
    | 'Gedung dan lingkungan madrasah'
    | 'Kegiatan siswa'
    | 'Kegiatan pembelajaran'
    | 'Kegiatan guru'
    | 'Praktik komputer'
    | 'Praktik laboratorium'
    | 'Keterampilan menjahit'
    | 'Kegiatan keagamaan'
    | 'Kegiatan pelatihan'
    | 'Prestasi siswa';
  imageUrl: string;
  caption?: string;
  date: string;
  order: number;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeIdOrUrl: string;
  category: string;
  description?: string;
  date: string;
  order: number;
}

export interface AgendaEvent {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  location: string;
  time?: string;
  description?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface PMBMConfig {
  academicYear: string;
  status: 'open' | 'closed' | 'extended';
  externalRegistrationUrl: string; // admin can configure direct PMBM website link
  brochureDownloadUrl?: string;
  registrationGuide: string;
  requirements: string[];
  contactPersonPhone: string;
  waves: {
    name: string;
    period: string;
    testDate: string;
    announcementDate: string;
    benefits: string;
  }[];
}

export interface PMBMApplicant {
  id: string;
  registrationNumber: string;
  fullName: string;
  nik: string;
  nisn: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  previousSchool: string;
  parentName: string;
  parentPhone: string;
  chosenProgram: string;
  boardingOption: 'PP Nurul Falah' | 'Non-Asrama / Laju';
  status: 'registered' | 'verified' | 'accepted' | 'waiting' | 'rejected';
  registrationDate: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  module: string;
  performedBy: string;
  details: string;
}

export interface WebSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  contactWhatsapp: string;
  logoUrl: string;
  heroBadgeText: string;
  heroHeadline: string;
  heroSubheadline: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  pmbmDirectUrl: string;
  enablePmbmDirectRedirect: boolean;
}

export interface DatabaseState {
  profile: SchoolProfile;
  teachers: TeacherStaff[];
  facilities: Facility[];
  achievements: Achievement[];
  programs: Program[];
  news: NewsArticle[];
  announcements: Announcement[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  agenda: AgendaEvent[];
  pmbm: PMBMConfig;
  applicants: PMBMApplicant[];
  settings: WebSettings;
  auditLogs: AuditLog[];
  adminUsers: {
    username: string;
    passwordHash: string; // or plain for matching 'marobin2026'
    name: string;
    role: string;
    lastLogin?: string;
  }[];
}
