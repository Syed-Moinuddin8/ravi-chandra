import { Course, Faculty, Testimonial, GalleryItem, FAQItem, RankHolder } from './types';

export const COURSES: Course[] = [
  {
    id: 'ca-foundation',
    name: 'CA Foundation Coaching',
    badge: 'Flagship Program',
    description: 'Complete exam-oriented, concept-based coaching tailored for the latest ICAI updated curriculum. Designed to turn beginners into confident scholars.',
    duration: '6 Months Intensive Program',
    status: 'active',
    startingBatch: 'Upcoming Batch: July 15, 2026',
    subjects: [
      {
        id: 'acc',
        name: 'Financial Accounting',
        code: 'Paper 1',
        description: 'Comprehensive grounding in accounting concepts, preparation of financial statements, partnership accounts, and company accounts.'
      },
      {
        id: 'law',
        name: 'Business Laws',
        code: 'Paper 2',
        description: 'Detailed analysis of regulatory frameworks, Indian Contract Act, Sale of Goods Act, Partnership Act, and LLPs.'
      },
      {
        id: 'econ',
        name: 'Business Economics',
        code: 'Paper 3',
        description: 'Micro and macroeconomics concepts, market structures, public finance, international trade, and Indian economic systems.'
      },
      {
        id: 'quant',
        name: 'Quantitative Aptitude',
        code: 'Paper 4',
        description: 'Logical reasoning, business mathematics, calculus, probability, and advanced statistics with shortcut methodologies.'
      }
    ],
    features: [
      'Concept-Based Classroom Teaching',
      'Daily 1-on-1 Practice & Review Sessions',
      'Weekly Chapter-wise Mock Exams',
      'Personalized Doubt Solving Sessions',
      'Full Syllabus Revision & ICAI Test series',
      'In-House Premium Printed Books',
      'Lifetime Coaching Support Policy',
      'Dedicated Hostel & PG Facilities'
    ]
  },
  {
    id: 'ca-intermediate',
    name: 'CA Intermediate',
    badge: 'Advanced Level',
    description: 'Highly structured advanced coaching focusing on deep analytical skills, exhaustive coverage of Group 1 & Group 2 subjects, and mock drills.',
    duration: '9 Months Regular Program',
    status: 'coming-soon',
    subjects: [],
    features: [
      'Duo-Faculty Specialization System',
      'Exhaustive Group 1 & 2 coverage',
      'Weekly Standardized Mock Exams',
      'Industry case-studies'
    ]
  },
  {
    id: 'ca-final',
    name: 'CA Final Masterclass',
    badge: 'Expert Level',
    description: 'Elite mentorship and advanced analytical concepts for the ultimate milestone of Chartered Accountancy. Commencing shortly.',
    duration: '12 Months Integrated Path',
    status: 'coming-soon',
    subjects: [],
    features: [
      'Senior CA Mentor Advisory',
      'Focus on practical applications',
      'Direct mock evaluations',
      'Exclusive final revision modules'
    ]
  }
];

export const FOUNDER_PROFILE: Faculty = {
  id: 'ravi-chandra',
  name: 'CA Ravi Chandra, FCA',
  role: 'Founder & Chief Mentor',
  qualifications: [
    'Fellow Member of ICAI (FCA)',
    'B.Com Gold Medalist',
    'Certified Career Coach & Educational Visionary'
  ],
  experience: '15+ Years of teaching excellence with 5,000+ CA Foundation and Intermediate students mentored in Karnataka and Andhra Pradesh.',
  philosophy: 'I believe CA is not about memorizing guidelines; it is about building an intuitive sense for financial structures. We teach concepts, not shortcuts, and we support our students until they achieve their dreams.',
  achievements: [
    'Produced over 120+ All India Rank (AIR) and State-level top scorers.',
    'Consistently maintaining a 75%+ passing rate in CA Foundation, far exceeding the national average of 25%.',
    'Eminent speaker and advisory panelist in multiple corporate accounting conferences.'
  ],
  imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop', // Professional Indian executive
  bio: 'CA Ravi Chandra established the RC CA Academy with a single-minded vision: to democratize high-end CA coaching for students in Ballari and neighboring districts. Known for his legendary storytelling style of teaching dry business laws and complex financial accounting, he turns abstract ICAI standards into practical, life-like scenarios. Under his guidance, Ballari has emerged as a major talent hub for future Chartered Accountants.'
};

export const RANK_HOLDERS: RankHolder[] = [
  {
    id: 'r1',
    name: 'Anjali Sharma',
    rank: 'Score: 368 / 400',
    score: 'Distinction Class (Ballari Topper)',
    year: 'Dec 2025 CA Foundation',
    imageUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=400&auto=format&fit=crop',
    message: 'RC CA Academy is hands-down the best. CA Ravi Chandra sir makes even the trickiest laws feel like a fun story. The weekly mock tests made me completely fearless before the final exam!'
  },
  {
    id: 'r2',
    name: 'Karthik Gowda',
    rank: 'Score: 355 / 400',
    score: '98th Percentile in Quant Aptitude',
    year: 'Dec 2025 CA Foundation',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    message: 'The mathematical shortcut techniques taught here saved me in Paper 4. The lifetime coaching guarantee gave me peace of mind, though I cleared easily in my very first attempt!'
  },
  {
    id: 'r3',
    name: 'Meghana Rao',
    rank: 'Score: 342 / 400',
    score: 'Distinction in Economics',
    year: 'June 2025 CA Foundation',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    message: 'Coming from a non-commerce science background, accounting was a nightmare. The concept-based teaching at RC Academy built my foundations from ground zero. Highly recommend!'
  },
  {
    id: 'r4',
    name: 'Prajwal Reddy',
    rank: 'Score: 338 / 400',
    score: 'Distinction in Accountancy',
    year: 'June 2025 CA Foundation',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    message: 'The disciplined hostel environment and the daily 1-on-1 mentorship after regular classes are the secrets behind my score. The faculty literally lives and breathes CA with you.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Dr. S. Srinivas Reddy',
    role: 'Parent of Prajwal Reddy (338/400)',
    rating: 5,
    content: 'As a doctor, I wanted the best professional discipline for my son. RC CA Academy delivered exactly that. The PG hostels are extremely clean and safe, and Ravi Chandra sir personally monitors every student’s performance.',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
    type: 'parent',
    isVerified: true
  },
  {
    id: 't2',
    name: 'Neha Deshpande',
    role: 'Cleared CA Foundation in June 2025',
    rating: 5,
    content: 'The "Teach Until You Succeed" policy is a blessing. Even though I was extremely nervous and had low self-esteem initially, the personal coaching and mentorship helped me clear in one shot. Best institute in Ballari.',
    avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=200&auto=format&fit=crop',
    type: 'student',
    isVerified: true
  },
  {
    id: 't3',
    name: 'Ramesh K. Basappa',
    role: 'Parent of Rohini K. (CA Aspirant)',
    rating: 5,
    content: 'Since we reside in a village near Hosapete, safety was our prime concern for our daughter. RC Academy’s separate hostel for girls has high security, excellent healthy food, and a perfect study room ecosystem.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    type: 'parent',
    isVerified: true
  },
  {
    id: 't4',
    name: 'Vikram Joshi',
    role: 'Cleared Dec 2025 Foundation',
    rating: 5,
    content: 'Unmatched curriculum focus. The printed booklets cover 100% of the ICAI syllabus, study material, past year papers, and RTPs. You do not need to buy any other books if you join RC Academy.',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop',
    type: 'student',
    isVerified: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'classroom',
    title: 'Modern Interactive Classrooms',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
    description: 'Bright, premium air-conditioned classrooms equipped with ultra-HD interactive smart digital boards and spacious executive seating.'
  },
  {
    id: 'g2',
    category: 'students',
    title: 'Active Concept Study Group',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    description: 'Peer-to-peer interactive group sessions under the surveillance of designated course mentors.'
  },
  {
    id: 'g3',
    category: 'campus',
    title: 'RC Academy Premium Lobby',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    description: 'Elegant, welcoming reception lobby reflecting academic authority, elite design, and student support.'
  },
  {
    id: 'g4',
    category: 'events',
    title: 'CA Success & Award Ceremony',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
    description: 'CA Ravi Chandra honoring outstanding toppers and rank-holders during our annual Academic Excellence Day.'
  },
  {
    id: 'g5',
    category: 'classroom',
    title: 'Mentorship & Personal Doubt Clearing',
    imageUrl: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=800&auto=format&fit=crop',
    description: 'Post-lecture 1-on-1 counseling and intensive doubt clarification with subject experts.'
  },
  {
    id: 'g6',
    category: 'campus',
    title: 'Dedicated Study & Digital Library',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop',
    description: 'Quiet research and self-study zone accessible 14 hours a day with complete ICAI research material.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    category: 'general',
    question: 'Who is eligible to join the CA Foundation course at RC CA Academy?',
    answer: 'Students who have appeared or cleared their 10+2 (PUC-II / CBSE / ISC) exams are eligible to register and enroll. Commerce and non-commerce students alike are welcome, as we teach Accounting and Math entirely from the absolute basics.'
  },
  {
    id: 'f2',
    category: 'courses',
    question: 'What is the "Teach Until You Succeed" policy?',
    answer: 'This is our flagship promise. If a student is unable to clear their CA Foundation exam on the first attempt, they can attend our next regular coaching batches and mock series completely free of cost. We do not charge a single rupee in extra tuition fees until they successfully clear the exam. Our commitment is lifetime.'
  },
  {
    id: 'f3',
    category: 'hostel',
    question: 'Are there separate PG/hostel facilities for girls and boys?',
    answer: 'Yes! We offer separate, premium, highly secure hostel and PG facilities. Both boys and girls hostels are located within walking distance of the academy. They include nutritious home-style food (veg), CCTV monitoring, clean rooms, quiet study hours, and warden supervision.'
  },
  {
    id: 'f4',
    category: 'courses',
    question: 'How does RC Academy maintain such high passing rates (75%+)?',
    answer: 'Our secret is a combination of concept-based teaching, weekly exam series, and personalized daily mentoring. Every student is assigned a dedicated mentor who tracks their performance, checks their practice answer sheets, and reviews mock results to bridge gaps immediately.'
  },
  {
    id: 'f5',
    category: 'admissions',
    question: 'How can I enroll or book a free demo session?',
    answer: 'You can register online using our Enquiry Form, click "Book Free Demo", or directly call our ballari admissions office at +91 98869 97742. We offer a 3-day free trial classroom access so you can evaluate the teaching quality yourself before final admission.'
  },
  {
    id: 'f6',
    category: 'admissions',
    question: 'Does the academy provide comprehensive study materials?',
    answer: 'Absolutely. We provide high-quality, beautifully designed in-house printed textbooks and worksheets. These are updated for the latest ICAI curriculum change guidelines and contain over 2,000+ practical problems, solutions, previous RTPs, and past board questions.'
  }
];
