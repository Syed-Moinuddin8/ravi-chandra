export interface Subject {
  id: string;
  name: string;
  code: string;
  description: string;
}

export interface Course {
  id: string;
  name: string;
  badge: string;
  description: string;
  duration: string;
  subjects: Subject[];
  features: string[];
  status: 'active' | 'coming-soon';
  startingBatch?: string;
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  qualifications: string[];
  experience: string;
  philosophy: string;
  achievements: string[];
  imageUrl: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  achievement?: string;
  rating: number;
  content: string;
  avatarUrl: string;
  type: 'student' | 'parent';
  isVerified: boolean;
}

export interface GalleryItem {
  id: string;
  category: 'campus' | 'classroom' | 'students' | 'events';
  title: string;
  imageUrl: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'admissions' | 'courses' | 'hostel' | 'general';
}

export interface RankHolder {
  id: string;
  name: string;
  rank: string; // e.g. "AIR 4", "Score: 355/400"
  score: string;
  year: string;
  imageUrl: string;
  message: string;
}

export interface Enquiry {
  id: string;
  studentName: string;
  phone: string;
  email: string;
  qualification: string;
  preferredBatch: string;
  message: string;
  submittedAt: string;
  status: 'pending' | 'contacted' | 'admitted';
}
