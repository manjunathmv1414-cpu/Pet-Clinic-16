export interface VeterinaryService {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  species: string;
  duration: string;
  shortSummary: string;
  fullDescription: string;
  whatToExpect: string[];
  preparations: string[];
  image: string;
  imageAlt: string;
  illustrationKey:
    | 'consultation'
    | 'preventive'
    | 'vaccination'
    | 'surgery'
    | 'diagnostics'
    | 'dental'
    | 'nutrition'
    | 'senior'
    | 'emergency';
  surfaceTone: 'aqua' | 'pistachio' | 'porcelain' | 'midnight';
}

export interface VeterinaryDoctor {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialization: string;
  experienceSummary: string;
  education: string;
  bio: string;
  clinicalFocus: string[];
  consultationDays: string;
  portrait: string;
  portraitAlt: string;
  quote: string;
}

export interface ClinicFacility {
  id: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export interface PetCareStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  durationHint: string;
}

export interface PetParentStory {
  id: string;
  parentName: string;
  petName: string;
  petBreed: string;
  visitContext: string;
  story: string;
  image: string;
  imageAlt: string;
  neighborhood: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category:
    | 'Dog Healthcare'
    | 'Cat Healthcare'
    | 'Vaccination'
    | 'Nutrition'
    | 'Preventive Care'
    | 'Veterinary Advice';
  publishedDate: string;
  readingTime: string;
  authorSlug: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Medical Care' | 'Surgery & Dental' | 'Urgent Care';
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  brandShort: 'Oakwood Veterinary',
  legalName: 'Oakwood Veterinary Hospital',
  tagline: 'Expert Veterinarians. Compassionate Care. Happier Pets.',
  addressLine1: '742 Oakwood Terrace N',
  addressLine2: 'Seattle, WA 98103',
  fullAddress: '742 Oakwood Terrace N, Seattle, WA 98103',
  coordinates: { lat: 47.6612, lng: -122.3472 },
  phoneDisplay: '+1 (206) 555-0148',
  phoneHref: 'tel:+12065550148',
  whatsappHref:
    'https://wa.me/12065550148?text=Hello%20Oakwood%20Veterinary%20Hospital%2C%20I%20would%20like%20to%20inquire%20about%20a%20visit%20for%20my%20pet.',
  email: 'care@oakwoodvet.org',
  emergencyPhoneDisplay: '+1 (206) 555-0199',
  emergencyPhoneHref: 'tel:+12065550199',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '8:30 AM – 5:00 PM' },
    { days: 'Sunday (Urgent Triage)', time: '9:00 AM – 3:00 PM' },
  ],
  parkingNote: 'Dedicated ground-level client parking behind the north garden entrance with step-free stretcher access.',
  emergencyNote:
    'Same-day urgent triage during clinic hours. After-hours critical cases are stabilized and coordinated directly with Seattle Veterinary Specialists (12 minutes south).',
};

export const IMAGES = {
  heroMain: '/src/assets/images/hero_compassionate_care_1795001770042.jpg',
  heroDetail: '/src/assets/images/hero_vet_exam_detail_1795001770818.jpg',
  examRoom: '/src/assets/images/clinic_exam_room_1795001770271.jpg',
  surgicalSuite: '/src/assets/images/clinic_surgical_suite_1795001773119.jpg',
  drSarah: '/src/assets/images/doctor_elena_vance_1795001772508.jpg',
  drAkira: '/src/assets/images/doctor_marcus_chen_1795001772088.jpg',
  drPriya: '/src/assets/images/doctor_priya_nair_1795001773357.jpg',
  wellnessCare: '/src/assets/images/pet_wellness_care_1795001777559.jpg',
  parentStory: '/src/assets/images/pet_parent_story_1795001773659.jpg',
};

export const SERVICES: VeterinaryService[] = [
  {
    slug: 'general-consultation',
    index: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    species: 'Dogs & Cats',
    duration: '30 – 45 min',
    shortSummary:
      'Unhurried nose-to-tail physical examinations in calm, species-separated rooms built around low-stress handling.',
    fullDescription:
      'Every appointment begins with listening closely to what you have noticed at home. Our veterinarians perform thorough cardiopulmonary auscultation, ophthalmic and otoscopic checks, orthopedic palpation, and skin assessments without rushing your companion.',
    whatToExpect: [
      'Quiet check-in directly into a dedicated canine or feline suite',
      'Comprehensive physical examination covering heart, lungs, coat, joints, and oral health',
      'Written care summary and transparent cost estimate before any diagnostics',
    ],
    preparations: [
      'Bring prior vaccination or medical records if visiting for the first time',
      'Keep cats in a secure top-opening carrier lined with a familiar blanket',
      'Note any recent changes in appetite, water intake, or gait',
    ],
    image: IMAGES.examRoom,
    imageAlt: 'Veterinarian consulting with a Labrador and pet parent inside a sunlit birch-paneled room',
    illustrationKey: 'consultation',
    surfaceTone: 'porcelain',
  },
  {
    slug: 'preventive-healthcare',
    index: '02',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Care',
    species: 'Dogs & Cats',
    duration: '30 min',
    shortSummary:
      'Life-stage wellness screening, parasite protection, and baseline bloodwork designed to catch subtle changes early.',
    fullDescription:
      'Preventive medicine protects quality of life long before symptoms appear. We tailor annual and semi-annual wellness plans to your pet’s age, lifestyle, travel habits, and breed risk profile.',
    whatToExpect: [
      'Baseline CBC, chemistry panel, and urinalysis trends tracked over time',
      'Heartworm, flea, tick, and intestinal parasite risk assessment',
      'Weight, body condition scoring, and behavioral comfort review',
    ],
    preparations: [
      'Bring a fresh morning stool sample when advised during booking',
      'Share current parasite preventatives or supplements',
    ],
    image: IMAGES.wellnessCare,
    imageAlt: 'Border collie and gray cat resting calmly in a sunlit preventive care room',
    illustrationKey: 'preventive',
    surfaceTone: 'pistachio',
  },
  {
    slug: 'vaccination',
    index: '03',
    title: 'Vaccination & Immunity',
    shortTitle: 'Vaccination',
    species: 'Puppies, Kittens & Adults',
    duration: '20 – 30 min',
    shortSummary:
      'Evidence-based immunization protocols and titer guidance tailored to your pet’s real-world exposure.',
    fullDescription:
      'Rather than following a one-size-fits-all schedule, our clinicians review core and lifestyle vaccines—from Rabies, DHPP, and FVRCP to Bordetella and Leptospirosis—based on regional risk, boarding plans, and immune history.',
    whatToExpect: [
      'Full wellness check prior to any immunization to confirm fitness',
      'Ultra-fine low-volume administration with gentle distraction treats',
      'Digital vaccination certificate emailed immediately for daycare or travel',
    ],
    preparations: [
      'Inform your doctor of any prior vaccine sensitivity',
      'Bring your pet’s previous immunization booklet or clinic records',
    ],
    image: IMAGES.heroDetail,
    imageAlt: 'Veterinarian examining a calm French bulldog before preventive vaccination',
    illustrationKey: 'vaccination',
    surfaceTone: 'aqua',
  },
  {
    slug: 'pet-surgery',
    index: '04',
    title: 'Soft Tissue & Pet Surgery',
    shortTitle: 'Pet Surgery',
    species: 'Dogs & Cats',
    duration: 'Day Hospitalization',
    shortSummary:
      'Dedicated surgical suite with continuous multiparameter monitoring, warm air blankets, and tailored pain control.',
    fullDescription:
      'From routine spay and neuter procedures to mass removals, gastropexy, and soft-tissue repair, our surgical team combines strict aseptic protocol with individualized anesthesia and dedicated recovery nursing.',
    whatToExpect: [
      'Pre-anesthetic blood screening and customized sedation protocol',
      'Continuous ECG, capnography, blood pressure, and temperature monitoring',
      'Dedicated one-on-one recovery nurse until your pet is bright and comfortable',
    ],
    preparations: [
      'Fasting instructions are confirmed 24 hours prior to admission',
      'Morning drop-off between 8:00 AM and 9:00 AM with a post-op discharge consult',
    ],
    image: IMAGES.surgicalSuite,
    imageAlt: 'Veterinary surgical team monitoring a feline patient in a modern surgical suite',
    illustrationKey: 'surgery',
    surfaceTone: 'midnight',
  },
  {
    slug: 'diagnostics-laboratory',
    index: '05',
    title: 'Diagnostic & Laboratory Services',
    shortTitle: 'Diagnostics & Lab',
    species: 'Dogs & Cats',
    duration: 'Same-Day Results',
    shortSummary:
      'In-house hematology, digital radiography, and point-of-care ultrasound for clear clinical answers without long waits.',
    fullDescription:
      'When your pet is unwell, waiting days for laboratory results adds unnecessary worry. Our diagnostic wing pairs rapid in-house blood analyzers and high-definition digital X-ray with abdominal and thoracic ultrasound.',
    whatToExpect: [
      'Same-day complete blood counts, organ chemistry, and cytology',
      'Low-dose digital radiography reviewed alongside board-certified radiologists when needed',
      'Calm, padded ultrasound imaging without routine heavy sedation',
    ],
    preparations: [
      'Ask our care team whether an 8-hour fast is recommended before ultrasound',
      'Most routine bloodwork results are reviewed with you within 30 minutes',
    ],
    image: IMAGES.surgicalSuite,
    imageAlt: 'Digital diagnostic radiography monitor inside Oakwood Veterinary Hospital',
    illustrationKey: 'diagnostics',
    surfaceTone: 'aqua',
  },
  {
    slug: 'dental-healthcare',
    index: '06',
    title: 'Veterinary Dental Healthcare',
    shortTitle: 'Dental Care',
    species: 'Dogs & Cats',
    duration: 'Day Procedure',
    shortSummary:
      'Full-mouth digital dental X-rays, ultrasonic scaling, and periodontal treatment to protect heart, kidney, and oral comfort.',
    fullDescription:
      'Over 70% of adult dogs and cats show subtle dental disease below the gumline. We perform comprehensive anesthetized oral exams with full-mouth dental radiography, ultrasonic cleaning, polishing, and gentle extractions when indicated.',
    whatToExpect: [
      'Full-mouth digital dental radiographs to inspect roots and bone health',
      'Ultrasonic scaling above and below the gumline followed by enamel polishing',
      'Local nerve blocks and take-home pain relief if extractions are performed',
    ],
    preparations: [
      'Pre-procedure lab check ensures safe anesthesia tailored to age',
      'We provide a complete dental chart and home brushing guidance at pickup',
    ],
    image: IMAGES.wellnessCare,
    imageAlt: 'Border collie and cat in the preventive dental healthcare room with dental anatomy chart',
    illustrationKey: 'dental',
    surfaceTone: 'pistachio',
  },
  {
    slug: 'pet-nutrition',
    index: '07',
    title: 'Clinical Pet Nutrition',
    shortTitle: 'Pet Nutrition',
    species: 'All Life Stages',
    duration: '30 – 40 min',
    shortSummary:
      'Evidence-based dietary planning for growth, weight balance, food sensitivities, renal support, and gastrointestinal health.',
    fullDescription:
      'Nutrition shapes energy, joint longevity, coat health, and organ resilience. Whether navigating puppy growth, feline urinary health, or chronic allergies, our veterinarians calculate precise caloric and nutrient plans grounded in clinical science.',
    whatToExpect: [
      'Body condition and muscle condition scoring',
      'Exact daily kilocalorie targets and treat allowances',
      'Therapeutic diet guidance or balanced transition schedules',
    ],
    preparations: [
      'Snap a photo of your pet’s current food ingredient panel and treat labels',
      'Measure typical daily cup or gram portions for 2–3 days beforehand',
    ],
    image: IMAGES.heroMain,
    imageAlt: 'Healthy golden retriever and silver tabby cat relaxing on a timber bench',
    illustrationKey: 'nutrition',
    surfaceTone: 'porcelain',
  },
  {
    slug: 'senior-pet-care',
    index: '08',
    title: 'Senior Pet Mobility & Care',
    shortTitle: 'Senior Pet Care',
    species: 'Senior Dogs & Cats',
    duration: '45 min',
    shortSummary:
      'Compassionate arthritis management, metabolic monitoring, and comfort-first wellness for aging companions.',
    fullDescription:
      'Aging is not a disease, and subtle stiffness or nighttime restlessness often responds warmly to thoughtful care. We evaluate joint comfort, blood pressure, thyroid and kidney trends, and sensory changes every six months.',
    whatToExpect: [
      'Orthopedic mobility evaluation and arthritis pain-score mapping',
      'Semi-annual senior blood chemistry, thyroid, and blood pressure checks',
      'Multimodal comfort plans combining targeted therapy, home ergonomics, and nutrition',
    ],
    preparations: [
      'Bring short smartphone videos of your pet walking, rising, or climbing stairs at home',
      'List any over-the-counter joint supplements currently given',
    ],
    image: IMAGES.parentStory,
    imageAlt: 'Smiling pet parent embracing a senior golden retriever outside Oakwood Veterinary Clinic',
    illustrationKey: 'senior',
    surfaceTone: 'aqua',
  },
  {
    slug: 'emergency-care',
    index: '09',
    title: 'Urgent & Emergency Triage',
    shortTitle: 'Urgent Care',
    species: 'Dogs & Cats',
    duration: 'Immediate Triage',
    shortSummary:
      'Reserved daily urgent slots for sudden illness, lacerations, toxin exposure, and rapid respiratory or pain triage.',
    fullDescription:
      'Unexpected injuries and sudden symptoms cannot wait two weeks for a check-up. We hold dedicated urgent care appointments every day for acute vomiting, wound repair, allergic reactions, and pain stabilization.',
    whatToExpect: [
      'Immediate nurse triage upon arrival to assess vitals and comfort',
      'Rapid stabilization, IV fluid therapy, wound closure, or pain management',
      'Seamless referral handoff if overnight 24-hour ICU hospitalization is required',
    ],
    preparations: [
      'Call ahead at +1 (206) 555-0148 so our nursing team can prepare an urgent suite',
      'Bring packaging of any suspected plant, food, or medication ingested',
    ],
    image: IMAGES.heroDetail,
    imageAlt: 'Veterinarian performing a gentle urgent cardiac check on a French bulldog',
    illustrationKey: 'emergency',
    surfaceTone: 'midnight',
  },
];

export const DOCTORS: VeterinaryDoctor[] = [
  {
    slug: 'dr-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    credentials: 'DVM',
    role: 'Medical Director & Primary Care Veterinarian',
    specialization: 'Preventive Internal Medicine & Fear-Free Canine Care',
    experienceSummary: '11 years in companion animal general practice',
    education: 'Doctor of Veterinary Medicine, Washington State University',
    bio: 'Dr. Sarah Jenkins leads clinical standards at Oakwood Veterinary Hospital with a focus on unhurried diagnostics and calm patient handling. After a decade in primary care and urgent triage across the Pacific Northwest, she founded Oakwood’s care protocols around transparent communication and preventive longevity.',
    clinicalFocus: [
      'Comprehensive Preventive Medicine',
      'Endocrine & Renal Disease Management',
      'Fear-Free Canine Consultations',
      'Dermatology & Allergy Care',
    ],
    consultationDays: 'Mon, Tue, Thu, Fri',
    portrait: IMAGES.drSarah,
    portraitAlt: 'Dr. Sarah Jenkins smiling in dark teal scrubs in the hospital corridor',
    quote:
      'When a dog walks into an exam room with a relaxed tail because nobody rushed them, better medicine naturally follows.',
  },
  {
    slug: 'dr-akira-tanaka',
    name: 'Dr. Akira Tanaka',
    credentials: 'DVM',
    role: 'Lead Veterinary Surgeon & Diagnostics',
    specialization: 'Soft Tissue Surgery, Oral Surgery & Diagnostic Imaging',
    experienceSummary: '14 years in veterinary surgery and acute care',
    education: 'Doctor of Veterinary Medicine, University of California, Davis',
    bio: 'Dr. Akira Tanaka oversees Oakwood’s surgical suite and digital imaging program. Known by pet parents for his steady, unhurried discharge conversations, he prioritizes minimally invasive soft-tissue techniques, regional nerve blocks, and individualized anesthetic safety.',
    clinicalFocus: [
      'Soft Tissue & Abdominal Surgery',
      'Advanced Veterinary Dentistry & Extractions',
      'Point-of-Care Thoracic & Abdominal Ultrasound',
      'Perioperative Pain Management',
    ],
    consultationDays: 'Tue, Wed, Thu, Sat',
    portrait: IMAGES.drAkira,
    portraitAlt: 'Dr. Akira Tanaka standing calmly in teal scrubs outside the surgical suite',
    quote:
      'Precision in the operating room starts long before surgery—with careful listening, clear imaging, and gentle recovery.',
  },
  {
    slug: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma',
    credentials: 'DVM',
    role: 'Senior Associate Veterinarian',
    specialization: 'Feline Medicine, Diagnostic Cytology & Senior Wellness',
    experienceSummary: '8 years in feline-focused and multi-pet practice',
    education: 'Doctor of Veterinary Medicine, Cornell University',
    bio: 'Dr. Priya Sharma champions Oakwood’s quiet feline wing, designing feline-only handling techniques that honor how cats experience clinical spaces. Her work centers on chronic kidney care, feline hyperthyroidism, arthritis pain relief, and subtle behavioral cues.',
    clinicalFocus: [
      'Cat-Friendly Clinical Handling',
      'Feline Renal, Thyroid & Metabolic Care',
      'Senior Pet Mobility & Comfort Plans',
      'Clinical Nutrition Counseling',
    ],
    consultationDays: 'Mon, Wed, Fri, Sat',
    portrait: IMAGES.drPriya,
    portraitAlt: 'Dr. Priya Sharma gently holding a relaxed ginger tabby cat in a sunlit exam room',
    quote:
      'Cats hide discomfort remarkably well. Reading their quiet signals early gives us years of happier companionship together.',
  },
  {
    slug: 'dr-claire-bennett',
    name: 'Dr. Claire Bennett',
    credentials: 'DVM',
    role: 'Preventive Care & Urgent Triage Veterinarian',
    specialization: 'Pediatric Wellness, Dentistry & Same-Day Urgent Care',
    experienceSummary: '7 years in primary care and urgent veterinary triage',
    education: 'Doctor of Veterinary Medicine, Oregon State University',
    bio: 'Dr. Claire Bennett guides new puppy and kitten families through their foundational first year while leading same-day urgent care triage. She believes every visit is an opportunity to teach pet parents practical, reassuring home-care confidence.',
    clinicalFocus: [
      'Puppy & Kitten Developmental Wellness',
      'Tailored Vaccination Protocols',
      'Same-Day Urgent Care & Wound Repair',
      'Preventive Oral Health',
    ],
    consultationDays: 'Wed, Thu, Fri, Sun',
    portrait: IMAGES.heroDetail,
    portraitAlt: 'Dr. Claire Bennett listening to a French bulldog heartbeat with a stethoscope',
    quote:
      'Great veterinary care should never feel mysterious—we walk through every exam finding side by side with you.',
  },
];

export const FACILITIES: ClinicFacility[] = [
  {
    id: 'species-separated-lounges',
    title: 'Species-Separated Waiting & Exam Suites',
    category: 'Calm Architecture',
    summary:
      'Acoustic birch paneling, pheromone-diffused feline rooms, and non-slip warm surfaces minimize sensory stress from the moment you arrive.',
    details: [
      'Dedicated feline wing isolated from canine sightlines and sounds',
      'Floor-level comfort mats for large or arthritic dogs',
      'Natural daylight windows with frosted privacy glazing',
    ],
    image: IMAGES.examRoom,
    imageAlt: 'Bright birch-wood veterinary consultation room with dog, owner, and veterinarian',
  },
  {
    id: 'surgical-operating-suite',
    title: 'Positive-Pressure Surgical Theatre',
    category: 'Surgical Care',
    summary:
      'Equipped with LED shadowless lighting, heated surgical tables, isoflurane/sevoflurane anesthesia, and continuous capnography.',
    details: [
      'Multiparameter monitoring (ECG, SpO2, NIBP, EtCO2, core temp)',
      'Active convective warming blankets throughout surgery and recovery',
      'Dedicated glass-fronted recovery ward with continuous nurse observation',
    ],
    image: IMAGES.surgicalSuite,
    imageAlt: 'Clean veterinary operating theatre with overhead LED lamp and monitoring station',
  },
  {
    id: 'in-house-laboratory',
    title: 'Digital Radiography & In-House Lab',
    category: 'Diagnostics',
    summary:
      'Rapid point-of-care hematology, serum biochemistry, urinalysis, and low-dose digital X-ray deliver answers during your visit.',
    details: [
      '15-minute pre-anesthetic and urgent blood panels',
      'High-resolution digital dental and whole-body radiography',
      'Point-of-care abdominal and cardiac ultrasound suite',
    ],
    image: IMAGES.wellnessCare,
    imageAlt: 'Clean diagnostic and dental suite with natural light and examination equipment',
  },
  {
    id: 'dental-suite',
    title: 'Dedicated Oral & Dental Treatment Suite',
    category: 'Dental Health',
    summary:
      'Ultrasonic piezoelectric scalers, high-speed fiber-optic handpieces, and dedicated digital dental X-ray plates.',
    details: [
      'Full-mouth intraoral radiographic charting on every dental procedure',
      'Separate wet dental table keeping sterile surgery cleanly isolated',
      'Individualized post-dental comfort and home care coaching',
    ],
    image: IMAGES.heroMain,
    imageAlt: 'Calm reception and wellness lounge where pets rest comfortably after visits',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Experienced Veterinary Professionals',
    description:
      'Seasoned DVM clinicians collaborate across primary care, surgery, and feline medicine so complex cases receive multi-doctor insight.',
  },
  {
    number: '02',
    title: 'Personalized Pet Healthcare',
    description:
      'Care plans reflect your pet’s age, breed genetics, home routine, and comfort level rather than rigid checklists.',
  },
  {
    number: '03',
    title: 'Modern Diagnostic Facilities',
    description:
      'In-house blood analyzers, ultrasound, and digital radiography replace anxious multi-day waiting with timely answers.',
  },
  {
    number: '04',
    title: 'Compassionate Treatment',
    description:
      'Species-separated suites, warm blankets, and low-stress handling keep heart rates calm and trust intact.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    description:
      'Upfront written estimates, plain-language explanations of every option, and direct post-visit medical summaries.',
  },
  {
    number: '06',
    title: 'Ongoing Wellness Support',
    description:
      'Proactive follow-ups after procedures, lab check-ins, and accessible clinician messaging when questions arise at home.',
  },
];

export const CARE_JOURNEY: PetCareStep[] = [
  {
    stepNumber: '01',
    title: 'Schedule Your Visit',
    subtitle: 'Online, phone, or WhatsApp',
    description:
      'Choose a routine wellness window or same-day urgent slot. Share your pet’s history ahead of time so your room is prepared before you walk in.',
    durationHint: 'Takes 2 minutes',
  },
  {
    stepNumber: '02',
    title: 'Meet Your Veterinarian',
    subtitle: 'Calm room transition',
    description:
      'Skip crowded lobbies—settle directly into a warm canine or quiet feline room where your doctor meets your pet at eye level.',
    durationHint: 'Zero-rush greeting',
  },
  {
    stepNumber: '03',
    title: 'Consultation & Diagnosis',
    subtitle: 'Nose-to-tail clarity',
    description:
      'Thorough physical examination paired with in-house diagnostics when indicated, explained clearly with visual X-ray or lab walkthroughs.',
    durationHint: '30–45 min consult',
  },
  {
    stepNumber: '04',
    title: 'Personalized Treatment',
    subtitle: 'Transparent care plan',
    description:
      'Receive a tailored treatment or preventive plan with itemized options, comfortable medication formats, and clear home instructions.',
    durationHint: 'Written care guide',
  },
  {
    stepNumber: '05',
    title: 'Follow-up & Wellness',
    subtitle: 'Continued partnership',
    description:
      'Our nursing team checks in after new treatments or procedures and tracks long-term trends across every life stage.',
    durationHint: 'Lifelong continuity',
  },
];

export const PET_PARENT_STORIES: PetParentStory[] = [
  {
    id: 'story-milo',
    parentName: 'Hannah Alvarez',
    petName: 'Milo',
    petBreed: 'Golden Retriever, 6 yrs',
    visitContext: 'Soft Tissue Surgery & Recovery',
    story:
      'Milo used to tremble at the sight of a clinic door. At Oakwood, Dr. Tanaka sat on the floor with him before surgery, walked us through every monitor they used, and called twice while Milo was waking up. Walking out together later that afternoon felt effortless.',
    image: IMAGES.parentStory,
    imageAlt: 'Hannah hugging her golden retriever Milo outside Oakwood Veterinary Clinic',
    neighborhood: 'Fremont, Seattle',
  },
  {
    id: 'story-oliver',
    parentName: 'David & Mei-Ling Ortiz',
    petName: 'Oliver',
    petBreed: 'Ginger Tabby, 9 yrs',
    visitContext: 'Feline Renal & Dental Wellness',
    story:
      'Having a quiet cat-only wing changed everything for Oliver. Dr. Sharma caught early dental resorption on X-ray and balanced his kidney diet without overwhelming us with jargon. He came home hungry and purring.',
    image: IMAGES.drPriya,
    imageAlt: 'Ginger tabby Oliver resting comfortably in Dr. Priya Sharma’s arms',
    neighborhood: 'Green Lake, Seattle',
  },
  {
    id: 'story-winnie',
    parentName: 'Rachel & Tom Kowalski',
    petName: 'Winnie',
    petBreed: 'French Bulldog, 3 yrs',
    visitContext: 'Preventive Allergy & Cardiac Check',
    story:
      'Every estimate is clear before anything is done, and we never feel rushed out the door. Dr. Jenkins mapped out Winnie’s seasonal skin plan with practical home steps that actually worked within two weeks.',
    image: IMAGES.heroDetail,
    imageAlt: 'French bulldog Winnie during a calm cardiac auscultation check',
    neighborhood: 'Ballard, Seattle',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'annual-wellness-bloodwork-guide',
    title: 'Why Baseline Bloodwork Matters Long Before Pets Show Symptoms',
    category: 'Preventive Care',
    publishedDate: 'October 2026',
    readingTime: '5 min read',
    authorSlug: 'dr-sarah-jenkins',
    authorName: 'Dr. Sarah Jenkins, DVM',
    authorRole: 'Medical Director',
    excerpt:
      'Dogs and cats instinctively mask early organ shifts. Establishing healthy baseline lab trends in young adulthood gives your veterinarian a personal map for life.',
    image: IMAGES.examRoom,
    imageAlt: 'Veterinarian reviewing preventive wellness trends with a pet parent',
    keyTakeaways: [
      'Healthy “normal” ranges vary widely between individual dogs and cats.',
      'Tracking subtle 10–15% shifts over three years detects kidney and liver stress earlier than single snapshots.',
      'Annual screening pairs smoothly with routine vaccination visits.',
    ],
    sections: [
      {
        heading: 'The quiet truth about reference intervals',
        paragraphs: [
          'Standard laboratory reference ranges represent averages across thousands of healthy animals of varying breeds and sizes. A creatinine or liver enzyme value sitting inside the “normal” box may actually represent a meaningful shift for your individual pet if their own healthy baseline has always lived at the lower end.',
          'By recording baseline hematology and biochemistry while your companion is energetic and symptom-free, your clinical team builds an individualized trendline rather than relying on guesswork during an illness.',
        ],
      },
      {
        heading: 'When to transition from annual to semi-annual panels',
        paragraphs: [
          'For most adult dogs and cats between ages two and seven, an annual wellness panel alongside a physical exam provides strong continuity. Once large-breed dogs reach age six—or cats and smaller dogs pass age eight—checking key organ markers and blood pressure every six months reflects how rapidly life stages move in companion animals.',
        ],
      },
    ],
  },
  {
    slug: 'stress-free-feline-clinic-visits',
    title: 'Designing Calm Veterinary Visits for Sensitive Cats',
    category: 'Cat Healthcare',
    publishedDate: 'September 2026',
    readingTime: '4 min read',
    authorSlug: 'dr-priya-sharma',
    authorName: 'Dr. Priya Sharma, DVM',
    authorRole: 'Senior Associate Veterinarian',
    excerpt:
      'From carrier familiarity in your living room to acoustic separation inside the hospital, small choices transform how cats experience veterinary care.',
    image: IMAGES.drPriya,
    imageAlt: 'Dr. Priya Sharma gently holding a calm ginger cat in a sunlit room',
    keyTakeaways: [
      'Leave the carrier out at home as an everyday cozy bed rather than only on clinic mornings.',
      'Choose a hard-sided carrier with a removable top lid so your cat can stay inside the base during initial checks.',
      'Species-separated waiting areas reduce elevated heart rate and cortisol spikes.',
    ],
    sections: [
      {
        heading: 'Why cats avoid the carrier before the car even starts',
        paragraphs: [
          'For many cats, stress begins the moment a plastic carrier emerges from a hall closet—an unmistakable signal of unfamiliar smells and loud lobbies. Turning the carrier into an open, fleece-lined perch near a sunny window weeks in advance rewrites that association.',
        ],
      },
      {
        heading: 'How feline-specific rooms improve physical exam accuracy',
        paragraphs: [
          'High adrenaline raises feline blood glucose, blood pressure, and heart rate, making true clinical evaluation harder. Inside our quiet feline suites, warm towels, minimal restraint, and top-opening exams allow cats to settle so we hear subtle heart murmurs and palpate abdominal comfort accurately.',
        ],
      },
    ],
  },
  {
    slug: 'canine-dental-health-below-gumline',
    title: 'What Happens Beneath the Gumline: A Guide to Pet Dental Care',
    category: 'Dog Healthcare',
    publishedDate: 'August 2026',
    readingTime: '6 min read',
    authorSlug: 'dr-akira-tanaka',
    authorName: 'Dr. Akira Tanaka, DVM',
    authorRole: 'Lead Veterinary Surgeon',
    excerpt:
      'Sparkling crowns can hide painful root abscesses. Understanding digital dental X-rays and daily brushing habits protects comfort and longevity.',
    image: IMAGES.wellnessCare,
    imageAlt: 'Border collie and cat beside an anatomical veterinary dental diagram',
    keyTakeaways: [
      'More than 60% of each tooth structure lies hidden beneath the gumline.',
      'Non-anesthetic scaling leaves painful subgingival tartar and periodontal pockets untreated.',
      'Starting gentle 30-second tooth brushing three times a week meaningfully slows plaque buildup.',
    ],
    sections: [
      {
        heading: 'Why visual checks tell only half the story',
        paragraphs: [
          'Pets rarely stop eating when a tooth aches—they simply chew on the opposite side or swallow kibble whole. Because tooth roots extend deep into the jawbone, full-mouth digital dental radiographs are the only reliable way to detect hidden root infections, fractured enamel, or feline tooth resorption.',
        ],
      },
      {
        heading: 'Building an easy home oral-care habit',
        paragraphs: [
          'Use veterinary enzymatic toothpaste (never human fluoride paste) on a soft finger brush or gauze wrap. Reward immediately afterward so oral care feels like a pleasant evening routine.',
        ],
      },
    ],
  },
  {
    slug: 'personalized-vaccination-schedules',
    title: 'Core vs. Lifestyle Vaccines: Tailoring Immunity Without Over-Treating',
    category: 'Vaccination',
    publishedDate: 'July 2026',
    readingTime: '5 min read',
    authorSlug: 'dr-claire-bennett',
    authorName: 'Dr. Claire Bennett, DVM',
    authorRole: 'Preventive Care Veterinarian',
    excerpt:
      'How veterinarians balance essential core protection with regional risk factors like hiking trails, dog daycare, and indoor-only feline routines.',
    image: IMAGES.heroDetail,
    imageAlt: 'Veterinarian examining a French bulldog prior to tailored immunization',
    keyTakeaways: [
      'Core vaccines protect every pet against severe, widespread viral threats regardless of lifestyle.',
      'Lifestyle vaccines depend on trail water exposure, boarding, grooming, and local wildlife.',
      'Three-year core protocols reduce unnecessary injections while keeping immunity strong.',
    ],
    sections: [
      {
        heading: 'Distinguishing core immunity from situational risk',
        paragraphs: [
          'An indoor senior cat and a young golden retriever who swims in Pacific Northwest lakes face completely different pathogen exposures. Core vaccines—such as Rabies, canine DHPP, and feline FVRCP—form the foundation, while Leptospirosis or Bordetella are added thoughtfully when environmental exposure warrants them.',
        ],
      },
    ],
  },
  {
    slug: 'clinical-nutrition-weight-longevity',
    title: 'Body Condition Scoring & Daily Nutrition for Longer, Active Years',
    category: 'Nutrition',
    publishedDate: 'June 2026',
    readingTime: '4 min read',
    authorSlug: 'dr-sarah-jenkins',
    authorName: 'Dr. Sarah Jenkins, DVM',
    authorRole: 'Medical Director',
    excerpt:
      'Measuring portions by weight, recognizing subtle rib-cover cues, and balancing treats so nutrition fuels joint resilience without excess strain.',
    image: IMAGES.heroMain,
    imageAlt: 'Healthy golden retriever and silver tabby cat in warm clinic sunlight',
    keyTakeaways: [
      'You should easily feel your pet’s ribs with light flat-hand pressure without pressing hard.',
      'Treats and dental chews should stay below 10% of daily kilocalories.',
      'Kitchen gram scales prevent silent 15–20% overfeeding common with scoop cups.',
    ],
    sections: [
      {
        heading: 'Reading body condition with your hands, not just the scale',
        paragraphs: [
          'Two dogs of identical breed and height can differ by eight pounds in ideal lean muscle mass. Checking for an hourglass waist from above and a clean abdominal tuck from the side helps you spot gradual weight drift months before joints feel extra load.',
        ],
      },
    ],
  },
  {
    slug: 'recognizing-urgent-symptoms-early',
    title: 'When to Wait and When to Come In: An Urgent Triage Guide for Pet Parents',
    category: 'Veterinary Advice',
    publishedDate: 'May 2026',
    readingTime: '5 min read',
    authorSlug: 'dr-akira-tanaka',
    authorName: 'Dr. Akira Tanaka, DVM',
    authorRole: 'Lead Veterinary Surgeon',
    excerpt:
      'Clear, calm guidance on red-flag symptoms—from breathing shifts and unproductive retching to sudden lethargy—so you know when to call immediately.',
    image: IMAGES.surgicalSuite,
    imageAlt: 'Veterinary clinicians monitoring patient vitals inside the hospital suite',
    keyTakeaways: [
      'Labored breathing, pale gums, collapse, or repeated unproductive retching warrant immediate evaluation.',
      'Cats straining in the litter box without producing urine need urgent same-day assessment.',
      'Calling ahead lets our nursing team ready oxygen, fluid lines, or isolation suites before arrival.',
    ],
    sections: [
      {
        heading: 'Three quick checks you can safely do at home',
        paragraphs: [
          'Before calling our triage desk, notice your pet’s resting breathing rate while asleep (normally under 30 breaths per minute), inspect gum color for healthy bubblegum pinkness, and note whether they can keep small sips of water down. Sharing those three observations helps our team prioritize care instantly.',
        ],
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How early should I arrive for a first-time appointment?',
    answer:
      'Plan to arrive 10 minutes ahead of your scheduled time, or submit your prior veterinary records electronically when booking so our doctors can review them before you step into your room.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'Do you have separate areas for cats and dogs?',
    answer:
      'Yes. Cats are welcomed into a dedicated acoustic feline wing away from dog traffic, equipped with calming feline pheromones, elevated carrier benches, and warm exam mats.',
  },
  {
    id: 'faq-3',
    category: 'Medical Care',
    question: 'Will I receive a cost estimate before tests or treatments begin?',
    answer:
      'Always. After examining your pet, your veterinarian walks through recommended diagnostic or treatment options with an itemized written estimate before any procedure starts.',
  },
  {
    id: 'faq-4',
    category: 'Medical Care',
    question: 'How fast do bloodwork and X-ray results come back?',
    answer:
      'Routine in-house blood counts, chemistry panels, urinalysis, and digital radiographs are typically reviewed with you during the same appointment—often within 20 to 30 minutes. Specialized external biopsies or cultures return in 2–5 business days.',
  },
  {
    id: 'faq-5',
    category: 'Surgery & Dental',
    question: 'How is anesthesia monitored during surgery and dental procedures?',
    answer:
      'Every patient undergoes pre-anesthetic lab screening and receives a customized sedation plan. Throughout the procedure and recovery, a dedicated veterinary nurse monitors ECG, blood pressure, oxygen saturation, carbon dioxide levels, and core body temperature.',
  },
  {
    id: 'faq-6',
    category: 'Surgery & Dental',
    question: 'Does my dog or cat need to fast before surgery or dental cleaning?',
    answer:
      'Most adult dogs and cats should have no solid food after 10:00 PM the evening before surgery, while keeping fresh water available until morning. Puppies, kittens, and diabetic patients receive tailored fasting schedules.',
  },
  {
    id: 'faq-7',
    category: 'Urgent Care',
    question: 'Do you accept same-day urgent cases?',
    answer:
      'Yes. We reserve urgent triage windows every day including Sunday hours (9:00 AM – 3:00 PM). Please call +1 (206) 555-0148 prior to heading over so our nursing team can prepare for your pet’s arrival.',
  },
  {
    id: 'faq-8',
    category: 'Urgent Care',
    question: 'What happens if my pet needs overnight emergency hospitalization?',
    answer:
      'For critical overnight monitoring or 24-hour intensive care, our clinicians stabilize your pet first and coordinate direct records and imaging transfer with our partner 24/7 emergency specialty hospital 12 minutes south.',
  },
];
